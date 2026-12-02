import API from './axiosInstance';

// ─── START CHECKOUT ──────────────────────────────────────────────────
export const createCheckoutSession = async () => {
  const { data } = await API.post('/subscription/create-checkout-session');
  return data.url; // Stripe checkout URL
};

// ─── VERIFY AFTER REDIRECT ───────────────────────────────────────────
export const verifySession = async (sessionId) => {
  const { data } = await API.get(`/subscription/verify-session?session_id=${sessionId}`);
  return data;
};

// ─── GET STATUS ──────────────────────────────────────────────────────
export const getSubscriptionStatus = async () => {
  const { data } = await API.get('/subscription/status');
  return data;
};

// ─── CANCEL ──────────────────────────────────────────────────────────
export const cancelSubscription = async () => {
  const { data } = await API.post('/subscription/cancel');
  return data;
};

// ─── STRIPE CUSTOMER PORTAL ──────────────────────────────────────────
export const getPortalSession = async () => {
  const { data } = await API.post('/subscription/portal');
  return data.url;
};