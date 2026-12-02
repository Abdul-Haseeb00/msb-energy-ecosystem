import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import OpenAI from 'openai';

dotenv.config();

// ─── Validate ENV ───
if (!process.env.GROQ_API_KEY) {
  console.error('❌ ERROR: GROQ_API_KEY not found in .env file');
  process.exit(1);
}

const app = express();
app.use(cors({ origin: '*' })); // Allow all origins for dev
app.use(express.json());

// ─── Groq Client ───
const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

const CHAT_MODEL = process.env.GROQ_MODEL || 'llama3-8b-8192';

// ─── Load Knowledge Base with validation ───
let knowledgeBase = [];
try {
  const raw = fs.readFileSync('./knowledge.json', 'utf-8');
  knowledgeBase = JSON.parse(raw);
  if (!Array.isArray(knowledgeBase)) throw new Error('knowledge.json must be an array');
  console.log(`📚 Loaded ${knowledgeBase.length} knowledge chunks`);
} catch (err) {
  console.error('❌ Failed to load knowledge.json:', err.message);
  console.error('Make sure knowledge.json exists in the same folder as server.js');
  process.exit(1);
}

// ─── Local Search Engine (No external embeddings needed) ───
function tokenize(text) {
  return text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2);
}

const kbTokens = knowledgeBase.map(item => [
  ...tokenize(item.id.replace(/-/g, ' ')),
  ...tokenize(item.text)
]);
const allTokens = [...new Set(kbTokens.flat())];

function createVector(tokens, vocab) {
  const vec = new Array(vocab.length).fill(0);
  tokens.forEach(t => {
    const i = vocab.indexOf(t);
    if (i !== -1) vec[i]++;
  });
  return vec;
}

const kbVectors = kbTokens.map(t => createVector(t, allTokens));

function cosineSim(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return (na && nb) ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
}

const boosts = {
  service: ['services-fuel','services-storage','services-marketing','services-trading','services-future','faq-services'],
  services: ['services-fuel','services-storage','services-marketing','services-trading','services-future','faq-services'],
  product: ['products-lpg'], products: ['products-lpg'],
  lpg: ['products-lpg','faq-services','faq-emergency'],
  contact: ['contact-address','contact-phone','contact-email'],
  founder: ['founder'], malik: ['founder'], sherbaz: ['founder'],
  experience: ['experience-stats'], employee: ['experience-stats'],
  terminal: ['counters'], depot: ['counters'], depots: ['counters'],
  bowser: ['counters'], bowsers: ['counters'],
  price: ['faq-payment'], payment: ['faq-payment'],
  order: ['faq-order'], delivery: ['faq-delivery-area','faq-order'],
  safety: ['faq-safety','faq-emergency'], emergency: ['faq-emergency'],
  privacy: ['privacy-policy'], terms: ['terms-liability'],
  company: ['company-overview','companies-list'], companies: ['company-overview','companies-list'],
  msb: ['company-overview','companies-list'], about: ['company-overview','founder'],
  location: ['contact-address'], address: ['contact-address'],
  phone: ['contact-phone'], email: ['contact-email'], ogra: ['faq-ogra','company-overview'],
};

function searchKnowledgeBase(question) {
  const qTokens = tokenize(question);
  const qVec = createVector(qTokens, allTokens);

  let scored = kbVectors.map((vec, idx) => ({
    idx,
    score: cosineSim(qVec, vec),
  }));

  // Keyword boost
  const q = question.toLowerCase();
  const boostedIds = new Set();
  for (const [kw, ids] of Object.entries(boosts)) {
    if (q.includes(kw)) ids.forEach(id => boostedIds.add(id));
  }
  if (boostedIds.size > 0) {
    const b = [], r = [];
    for (const s of scored) {
      if (boostedIds.has(knowledgeBase[s.idx].id)) {
        s.score = Math.max(s.score, 0.90);
        b.push(s);
      } else r.push(s);
    }
    scored = [...b, ...r];
  }

  scored.sort((a, b) => b.score - a.score);
  const top3 = scored.slice(0, 3);
  const best = top3[0]?.score || 0;
  const THRESHOLD = 0.20;
  const hasMatch = best > THRESHOLD;
  const context = top3.map(s => knowledgeBase[s.idx].text).join('\n\n---\n\n');

  return { hasMatch, best, context, top3 };
}

// ─── Health Check ───
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', knowledgeChunks: knowledgeBase.length, model: CHAT_MODEL });
});

// ─── Chat Endpoint ───
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    console.log(`[Chat] User: "${message}"`);

    // 1. Search local KB
    const { hasMatch, best, context } = searchKnowledgeBase(message);
    console.log(`[Search] best=${best.toFixed(3)} | match=${hasMatch}`);

    // 2. Build prompt
    let systemPrompt = '';
    if (hasMatch) {
      systemPrompt = `You are the official MSB Energy assistant. Answer using ONLY the company information below. Be concise (2-4 sentences). If the info doesn't fully answer, say so honestly. Never invent facts.

COMPANY INFORMATION:
${context}`;
    } else {
      systemPrompt = `You are the official MSB Energy assistant. This question was not found in our company database. Answer briefly using general knowledge about energy, petroleum, LPG, and logistics. If the question is completely unrelated to energy/logistics, reply: "I can help with MSB Energy's petroleum, LPG, and logistics services. Please contact us at info@msbenergy.com."`;
    }

    // 3. Call Groq (Streaming)
    const stream = await openai.chat.completions.create({
      model: CHAT_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      stream: true,
      temperature: 0.5,
      max_tokens: 300,
      top_p: 0.9,
    });

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content || '';
      if (token) {
        res.write(`data: ${JSON.stringify({ token })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true, source: hasMatch ? 'msb-knowledge' : 'groq-fallback', confidence: best })}\n\n`);
    res.end();

  } catch (err) {
    console.error('[ERROR]', err.message);
    // If headers already sent, we can't send JSON fallback
    if (!res.headersSent) {
      return res.status(500).json({ error: 'Server error', detail: err.message });
    }
    res.end();
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n✅ MSB Energy Chat Server running`);
  console.log(`🌐 Backend:  http://localhost:${PORT}`);
  console.log(`🩺 Health:   http://localhost:${PORT}/api/health`);
  console.log(`🤖 Groq:     ${CHAT_MODEL}`);
  console.log(`📚 KB:       ${knowledgeBase.length} chunks\n`);
});