import React, { useState, useRef, useEffect } from "react";

const STORAGE_KEY = "msb_chat_history";
const STORAGE_VIEW = "msb_chat_last_view";

const CATEGORIES = [
  {
    id: "faq",
    label: "FAQs",
    desc: "Common questions answered instantly",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    ),
  },
  {
    id: "query",
    label: "Ask a Question",
    desc: "Chat with our AI assistant",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "contact",
    label: "Contact Us",
    desc: "Phone, email & office address",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: "about",
    label: "About MSB",
    desc: "Company overview & founder",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

const FAQ_TOPICS = [
  { label: "Services", query: "What services does MSB Energy offer?" },
  { label: "LPG Products", query: "What LPG products do you offer?" },
  { label: "Safety", query: "What safety standards do you follow?" },
  { label: "Delivery", query: "What is your delivery coverage?" },
  { label: "Payments", query: "What are your payment terms?" },
  { label: "Distributorship", query: "How can I become a distributor?" },
];

const CONTACT_INFO = [
  {
    label: "Phone",
    value: "+92-51-835-9276",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Mobile",
    value: "+92 300 1234567",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "info@msbenergy.com",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: "Address",
    value:
      "78-Al-Razzaq Plaza, First Floor, Near Dominos Pizza, Commercial Area, Rawalpindi, Pakistan",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1f2937"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const ABOUT_CARDS = [
  {
    title: "Company",
    text: "MSB Energy Group is a Pakistan Private Limited company licensed by OGRA, delivering petroleum, LPG, and logistics solutions since 2021.",
  },
  {
    title: "Founder",
    text: "Malik Sherbaz, Founder & Director, brings 20+ years of industry experience across Petroleum, Logistics, and LPG sectors.",
  },
  {
    title: "Companies",
    text: "MSB Energy, MSB Logistics, MSB Petroleum, and Econ LPG Pakistan.",
  },
  {
    title: "Stats",
    text: "4+ years experience • 1,750+ employees • 98% client satisfaction • Approved by OGRA",
  },
];

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState("home");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // ─── Load saved chat on mount ───
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const savedView = localStorage.getItem(STORAGE_VIEW);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          if (savedView === "chat") setView("chat");
        }
      }
    } catch (e) {
      console.warn("Failed to load chat history", e);
    }
  }, []);

  // ─── Auto-save chat on every message / view change ───
  useEffect(() => {
    try {
      if (messages.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
        localStorage.setItem(STORAGE_VIEW, view);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(STORAGE_VIEW);
      }
    } catch (e) {
      console.warn("Failed to save chat history", e);
    }
  }, [messages, view]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, view, loading]);

  useEffect(() => {
    if (isOpen && view === "chat") inputRef.current?.focus();
  }, [isOpen, view]);

  // ─── Re-focus input when bot finishes responding ───
  useEffect(() => {
    if (!loading && isOpen && view === "chat") {
      inputRef.current?.focus();
    }
  }, [loading, isOpen, view]);

  // ─── Navigation only (does NOT wipe history) ───
  const goHome = () => {
    setView("home");
    setInput("");
  };

  // ─── Full clear (wipes history + storage) ───
  const clearChat = () => {
    setView("home");
    setMessages([]);
    setInput("");
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_VIEW);
  };

  const startChat = (initialQuery = "") => {
    setView("chat");
    if (initialQuery) {
      sendMessage(initialQuery);
    } else if (messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          content:
            "Hello! I'm your MSB Energy assistant. How can I help you today?",
          time: formatTime(),
        },
      ]);
    }
  };

  const formatTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const sendMessage = async (textOverride) => {
    const text = textOverride || input.trim();
    if (!text || loading) return;

    if (!textOverride) setInput("");

    // Keep input focused so user can type again immediately
    setTimeout(() => inputRef.current?.focus(), 0);

    const now = formatTime();
    const newMessages = [
      ...messages,
      { role: "user", content: text, time: now },
      { role: "assistant", content: "", time: now },
    ];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) throw new Error("Backend error");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.token) {
              fullText += data.token;
              setMessages((prev) => {
                const next = [...prev];
                next[next.length - 1] = {
                  ...next[next.length - 1],
                  content: fullText,
                };
                return next;
              });
            }
            if (data.done) setLoading(false);
          } catch (e) {}
        }
      }
    } catch (err) {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          ...next[next.length - 1],
          content:
            "Sorry, I'm having trouble connecting. Please try again later.",
        };
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; }

  .msb-trigger {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    z-index: 1000;
    background: linear-gradient(135deg, #f47e20 0%, #e55a00 100%);
    box-shadow: 0 8px 32px rgba(244,126,32,0.4), 0 2px 8px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
  }
  .msb-trigger:hover { transform: scale(1.1); box-shadow: 0 12px 40px rgba(244,126,32,0.55); }
  .msb-trigger.hidden { opacity: 0; pointer-events: none; transform: scale(0.6) translateY(20px); }
  .msb-trigger.visible { opacity: 1; pointer-events: all; }

  .msb-window {
    position: fixed;
    bottom: 96px;
    right: 24px;
    width: 420px;
    max-width: calc(100vw - 48px);
    height: 600px;
    max-height: calc(100vh - 130px);
    background: #fff;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    z-index: 1000;
    box-shadow: 0 24px 80px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.08);
    transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
    transform-origin: bottom right;
  }
  .msb-window.closed { opacity: 0; transform: scale(0.88) translateY(20px); pointer-events: none; }
  .msb-window.open { opacity: 1; transform: scale(1) translateY(0); pointer-events: all; }

  .msb-header {
    background: linear-gradient(135deg, #1a237e 0%, #283170 100%);
    padding: 20px 24px;
    flex-shrink: 0;
    position: relative;
  }
  .msb-header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .msb-header-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .msb-header-avatar {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255,255,255,0.2);
    position: relative;
  }
  .msb-header-avatar svg { color: white; }
  .msb-status-dot {
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #22c55e;
    border: 2px solid #1a237e;
  }
  .msb-header-text h3 {
    color: white;
    font-size: 1.05rem;
    font-weight: 700;
    margin: 0;
  }
  .msb-header-text p {
    color: rgba(255,255,255,0.65);
    font-size: 0.78rem;
    margin: 2px 0 0;
    font-weight: 500;
  }
  .msb-close {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    border: none;
    background: rgba(255,255,255,0.1);
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .msb-close:hover { background: rgba(255,255,255,0.2); transform: rotate(90deg); }

  .msb-body {
    flex: 1;
    overflow-y: auto;
    background: #f8f9fb;
    overscroll-behavior: contain;
    padding: 0;
    scrollbar-width: thin;
    scrollbar-color: #d1d5db transparent;
  }
  .msb-body::-webkit-scrollbar { width: 5px; }
  .msb-body::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }

  .msb-home {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .msb-welcome {
    text-align: center;
    padding: 8px 0 4px;
  }
  .msb-welcome h2 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 6px;
  }
  .msb-welcome p {
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0;
    line-height: 1.5;
  }
  .msb-categories {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .msb-cat-card {
    background: white;
    border: 1.5px solid #e5e7eb;
    border-radius: 16px;
    padding: 20px 16px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    transition: all 0.25s ease;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  .msb-cat-card:hover {
    border-color: #f47e20;
    box-shadow: 0 8px 24px rgba(244,126,32,0.12);
    transform: translateY(-2px);
  }
  .msb-cat-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: linear-gradient(135deg, #fff5eb 0%, #ffedd5 100%);
    color: #f47e20;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .msb-cat-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #1f2937;
  }
  .msb-cat-desc {
    font-size: 0.75rem;
    color: #9ca3af;
    line-height: 1.4;
  }

  .msb-faq-view { padding: 20px 24px; }
  .msb-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #6b7280;
    background: none;
    border: none;
    cursor: pointer;
    margin-bottom: 16px;
    padding: 4px 0;
  }
  .msb-back:hover { color: #f47e20; }
  .msb-view-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 16px;
  }
  .msb-faq-grid {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .msb-faq-chip {
    background: white;
    border: 1.5px solid #e5e7eb;
    border-radius: 12px;
    padding: 14px 18px;
    text-align: left;
    font-size: 0.9rem;
    font-weight: 500;
    color: #374151;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .msb-faq-chip:hover {
    border-color: #f47e20;
    color: #f47e20;
    box-shadow: 0 4px 12px rgba(244,126,32,0.08);
  }

  .msb-contact-view { padding: 20px 24px; }
  .msb-contact-card {
    background: white;
    border: 1.5px solid #e5e7eb;
    border-radius: 14px;
    padding: 16px 18px;
    margin-bottom: 10px;
    display: flex;
    align-items: flex-start;
    gap: 14px;
  }
  .msb-contact-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .msb-contact-info h4 {
    font-size: 0.75rem;
    font-weight: 700;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin: 0 0 4px;
  }
  .msb-contact-info p {
    font-size: 0.9rem;
    font-weight: 500;
    color: #1f2937;
    margin: 0;
    line-height: 1.4;
    word-break: break-word;
  }

  .msb-about-view { padding: 20px 24px; }
  .msb-about-card {
    background: white;
    border: 1.5px solid #e5e7eb;
    border-radius: 14px;
    padding: 18px;
    margin-bottom: 12px;
  }
  .msb-about-card h4 {
    font-size: 0.8rem;
    font-weight: 700;
    color: #f47e20;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin: 0 0 8px;
  }
  .msb-about-card p {
    font-size: 0.85rem;
    color: #4b5563;
    line-height: 1.6;
    margin: 0;
    word-break: break-word;
  }

  .msb-chat-view { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }
  .msb-msg-row { display: flex; align-items: flex-end; gap: 10px; animation: msgIn 0.35s ease-out both; }
  .msb-msg-row.user { flex-direction: row-reverse; }
  .msb-msg-avatar {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  }
  .msb-msg-avatar.bot { background: linear-gradient(135deg,#1a237e,#283170); }
  .msb-msg-avatar.user { background: linear-gradient(135deg,#f47e20,#e55a00); }
  .msb-msg-content { display: flex; flex-direction: column; gap: 4px; max-width: 80%; }
  .msb-msg-row.user .msb-msg-content { align-items: flex-end; }
  .msb-bubble {
    padding: 12px 16px;
    border-radius: 18px;
    font-size: 0.875rem;
    line-height: 1.6;
    word-wrap: break-word;
  }
  .msb-bubble.bot {
    background: white;
    color: #374151;
    border-bottom-left-radius: 4px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    border-left: 3px solid #f47e20;
  }
  .msb-bubble.user {
    background: linear-gradient(135deg,#1a237e 0%,#283170 100%);
    color: white !important;
    border-bottom-right-radius: 4px;
    box-shadow: 0 4px 12px rgba(26,35,126,0.25);
  }
  .msb-bubble.user p {
    color: white !important;
    margin: 0;
  }
  .msb-msg-time { font-size: 0.7rem; color: #9ca3af; font-weight: 500; padding: 0 4px; }

  .msb-typing { display: flex; align-items: center; gap: 5px; height: 18px; padding: 2px 4px; }
  .msb-typing span {
    width: 7px; height: 7px; border-radius: 50%;
    background: linear-gradient(135deg,#f47e20,#e55a00);
    animation: typingBounce 1.4s ease-in-out infinite;
  }
  .msb-typing span:nth-child(2) { animation-delay: 0.2s; }
  .msb-typing span:nth-child(3) { animation-delay: 0.4s; }

  .msb-chat-footer {
    flex-shrink: 0;
    background: #F8F9FB;
    padding: 14px 20px 12px;
    border-top: 1px solid #f3f4f6;
  }
  .msb-input-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #F8F9FB;
    border-radius: 14px;
    padding: 4px 4px 4px 16px;
    border: 2px solid transparent;
    transition: all 0.3s;
  }
  .msb-input-wrap:focus-within {
    background: white;
    border-color: rgba(244,126,32,0.3);
    box-shadow: 0 0 0 4px rgba(244,126,32,0.08);
  }
  .msb-input-wrap input {
    flex: 1; border: none; background: transparent;
    font-size: 0.9rem; color: #1f2937; outline: none;
    padding: 8px 0; font-family: 'Inter', sans-serif;
    min-width: 0;
  }
  .msb-input-wrap input::placeholder { color: #9ca3af; }
  .msb-send {
    width: 38px; height: 38px;
    border-radius: 10px; border: none;
    background: linear-gradient(135deg,#f47e20,#e55a00);
    color: white; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.3s;
    box-shadow: 0 4px 12px rgba(244,126,32,0.3);
    flex-shrink: 0;
  }
  .msb-send:hover:not(:disabled) { transform: scale(1.08); }
  .msb-send:disabled { opacity: 0.4; cursor: not-allowed; }
  .msb-powered {
    text-align: center;
    font-size: 0.65rem;
    color: #d1d5db;
    margin: 8px 0 0;
    font-weight: 600;
    letter-spacing: 0.03em;
  }

  .msb-new-chat-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    padding: 10px;
    margin-top: 8px;
    background: white;
    border: 1.5px solid #e5e7eb;
    border-radius: 10px;
    color: #6b7280;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  .msb-new-chat-btn:hover {
    border-color: #ef4444;
    color: #ef4444;
  }

  @keyframes msgIn {
    0% { opacity: 0; transform: translateY(10px) scale(0.97); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes typingBounce {
    0%,60%,100% { transform: translateY(0); }
    30% { transform: translateY(-5px); }
  }

  /* ─── Tablet (≤ 768px) ─── */
  @media (max-width: 768px) {
    .msb-window {
      width: 380px;
    }
  }

  /* ─── Large phones / Small tablets (≤ 640px) ─── */
  @media (max-width: 640px) {
    .msb-window {
      width: 100%;
      max-width: calc(100vw - 32px);
      right: 16px;
      left: 16px;
      bottom: 80px;
      height: calc(100vh - 100px);
      max-height: 600px;
      border-radius: 16px;
    }
    .msb-window.closed {
      transform: scale(0.92) translateY(30px);
    }
    .msb-trigger {
      bottom: 16px;
      right: 16px;
      width: 54px;
      height: 54px;
    }
    .msb-home,
    .msb-faq-view,
    .msb-contact-view,
    .msb-about-view,
    .msb-chat-view {
      padding: 16px;
    }
    .msb-header {
      padding: 16px 20px;
    }
    .msb-categories {
      gap: 10px;
    }
    .msb-cat-card {
      padding: 16px 12px;
    }
    .msb-contact-info p {
      font-size: 0.85rem;
    }
    .msb-msg-content {
      max-width: 82%;
    }
  }

  /* ─── Small phones (≤ 480px) ─── */
  @media (max-width: 480px) {
    .msb-window {
      max-width: 100%;
      right: 0;
      left: 0;
      bottom: 0;
      height: 100dvh;
      max-height: 100dvh;
      border-radius: 0;
    }
    .msb-window.open {
      padding-bottom: env(safe-area-inset-bottom);
    }
    .msb-window.closed {
      transform: scale(0.92) translateY(100%);
    }
    .msb-header {
      padding: 14px 16px;
    }
    .msb-header-avatar {
      width: 38px;
      height: 38px;
    }
    .msb-home,
    .msb-faq-view,
    .msb-contact-view,
    .msb-about-view,
    .msb-chat-view {
      padding: 12px;
    }
    .msb-welcome h2 {
      font-size: 1.1rem;
    }
    .msb-welcome p {
      font-size: 0.82rem;
    }
    .msb-categories {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .msb-cat-card {
      flex-direction: row;
      text-align: left;
      align-items: center;
      padding: 12px 14px;
      gap: 12px;
    }
    .msb-cat-icon {
      width: 38px;
      height: 38px;
    }
    .msb-view-title {
      font-size: 1rem;
      margin-bottom: 12px;
    }
    .msb-faq-chip {
      padding: 12px 14px;
      font-size: 0.85rem;
    }
    .msb-contact-card {
      padding: 12px 14px;
      gap: 12px;
    }
    .msb-contact-icon {
      width: 36px;
      height: 36px;
    }
    .msb-about-card {
      padding: 14px;
      margin-bottom: 10px;
    }
    .msb-about-card p {
      font-size: 0.82rem;
    }
    .msb-msg-content {
      max-width: 85%;
    }
    .msb-bubble {
      padding: 10px 12px;
      font-size: 0.85rem;
    }
    .msb-chat-footer {
      padding: 10px 12px 8px;
    }
    .msb-input-wrap {
      padding: 2px 2px 2px 12px;
    }
    .msb-input-wrap input {
      font-size: 0.85rem;
    }
    .msb-send {
      width: 36px;
      height: 36px;
    }
    .msb-new-chat-btn {
      padding: 8px;
      font-size: 0.75rem;
    }
    .msb-powered {
      font-size: 0.6rem;
    }
  }

  /* ─── Extra small phones (≤ 360px) ─── */
  @media (max-width: 360px) {
    .msb-header-text h3 {
      font-size: 0.95rem;
    }
    .msb-header-text p {
      font-size: 0.7rem;
    }
    .msb-welcome h2 {
      font-size: 1rem;
    }
    .msb-welcome p {
      font-size: 0.78rem;
    }
    .msb-cat-label {
      font-size: 0.8rem;
    }
    .msb-cat-desc {
      font-size: 0.7rem;
    }
    .msb-faq-chip {
      padding: 10px 12px;
      font-size: 0.8rem;
    }
    .msb-contact-info h4 {
      font-size: 0.7rem;
    }
    .msb-contact-info p {
      font-size: 0.78rem;
    }
    .msb-about-card h4 {
      font-size: 0.75rem;
    }
    .msb-about-card p {
      font-size: 0.78rem;
    }
    .msb-msg-content {
      max-width: 88%;
      gap: 2px;
    }
    .msb-bubble {
      padding: 8px 10px;
      font-size: 0.8rem;
      border-radius: 14px;
    }
    .msb-msg-avatar {
      width: 24px;
      height: 24px;
    }
    .msb-msg-time {
      font-size: 0.65rem;
    }
    .msb-chat-view {
      gap: 12px;
      padding: 10px;
    }
  }

  /* ─── Landscape phones ─── */
  @media (max-height: 500px) and (orientation: landscape) {
    .msb-window {
      height: 100dvh;
      max-height: 100dvh;
      bottom: 0;
      border-radius: 0;
    }
    .msb-header {
      padding: 10px 16px;
    }
    .msb-welcome {
      display: none;
    }
    .msb-home {
      gap: 10px;
      padding: 10px;
    }
    .msb-cat-card {
      padding: 10px 12px;
    }
  }
`}</style>

      {/* Trigger */}
      <button
        className={`msb-trigger ${isOpen ? "hidden" : "visible"}`}
        onClick={() => setIsOpen(true)}
        aria-label="Open chat"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {/* Window */}
      <div className={`msb-window ${isOpen ? "open" : "closed"}`}>
        <div className="msb-header">
          <div className="msb-header-top">
            <div className="msb-header-brand">
              <div className="msb-header-avatar">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="12" cy="5" r="2" />
                  <path d="M12 7v4" />
                </svg>
                <span className="msb-status-dot" />
              </div>
              <div className="msb-header-text">
                <h3>MSB Assistant</h3>
                <p>Online — replies instantly</p>
              </div>
            </div>
            <button
              className="msb-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="msb-body">
          {view === "home" && (
            <div className="msb-home">
              <div className="msb-welcome">
                <h2>Welcome to MSB Energy</h2>
                <p>
                  How can we assist you today? Choose an option below or start a
                  conversation.
                </p>
              </div>
              <div className="msb-categories">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className="msb-cat-card"
                    onClick={() =>
                      cat.id === "query" ? startChat() : setView(cat.id)
                    }
                  >
                    <div className="msb-cat-icon">{cat.icon}</div>
                    <div className="msb-cat-label">{cat.label}</div>
                    <div className="msb-cat-desc">{cat.desc}</div>
                  </button>
                ))}
              </div>
              {messages.length > 0 && (
                <button
                  className="msb-new-chat-btn"
                  onClick={() => startChat()}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Resume last conversation
                </button>
              )}
            </div>
          )}

          {view === "faq" && (
            <div className="msb-faq-view">
              <button className="msb-back" onClick={goHome}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h3 className="msb-view-title">Frequently Asked Questions</h3>
              <div className="msb-faq-grid">
                {FAQ_TOPICS.map((faq) => (
                  <button
                    key={faq.label}
                    className="msb-faq-chip"
                    onClick={() => startChat(faq.query)}
                  >
                    <span>{faq.label}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          )}

          {view === "contact" && (
            <div className="msb-contact-view">
              <button className="msb-back" onClick={goHome}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h3 className="msb-view-title">Contact Information</h3>
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="msb-contact-card">
                  <div className="msb-contact-icon">{item.icon}</div>
                  <div className="msb-contact-info">
                    <h4>{item.label}</h4>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "about" && (
            <div className="msb-about-view">
              <button className="msb-back" onClick={goHome}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h3 className="msb-view-title">About MSB Energy Group</h3>
              {ABOUT_CARDS.map((card) => (
                <div key={card.title} className="msb-about-card">
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          )}

          {view === "chat" && (
            <div className="msb-chat-view">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`msb-msg-row ${msg.role === "user" ? "user" : ""}`}
                >
                  <div
                    className={`msb-msg-avatar ${msg.role === "user" ? "user" : "bot"}`}
                  >
                    {msg.role === "assistant" ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                        <line x1="12" y1="19" x2="12" y2="22" />
                        <line x1="8" y1="22" x2="16" y2="22" />
                      </svg>
                    ) : (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                  </div>
                  <div className="msb-msg-content">
                    <div
                      className={`msb-bubble ${msg.role === "user" ? "user" : "bot"}`}
                    >
                      {msg.content ? (
                        <p>{msg.content}</p>
                      ) : loading && idx === messages.length - 1 ? (
                        <div className="msb-typing">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      ) : null}
                    </div>
                    <span className="msb-msg-time">{msg.time}</span>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {view === "chat" && (
          <div className="msb-chat-footer">
            <div className="msb-input-wrap">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                disabled={loading}
              />
              <button
                className="msb-send"
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                aria-label="Send"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <button className="msb-new-chat-btn" onClick={clearChat}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Clear conversation
            </button>
            <p className="msb-powered">MSB Energy Group • AI Powered</p>
          </div>
        )}
      </div>
    </>
  );
};

export default ChatWidget;
