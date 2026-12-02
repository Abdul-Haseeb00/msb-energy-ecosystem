import Stripe from 'stripe';
import Subscription from '../../models/Subscription.js';
import User from '../../models/User.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ─── CREATE CHECKOUT SESSION ─────────────────────────────────────────
export const createSubscriptionCheckout = async (req, res) => {
  try {
    const user = req.user;

    if (!user?._id || !user?.email) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const priceId = process.env.STRIPE_YEARLY_PRICE_ID;
    if (!priceId) {
      console.error('❌ STRIPE_YEARLY_PRICE_ID not set');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    // 1) Block if any non‑terminal subscription exists (active, incomplete, past_due)
    const duplicate = await Subscription.findOne({
      user: user._id,
      status: { $nin: ['canceled', 'expired'] },
    });
    if (duplicate) {
      return res.status(400).json({
        message: 'You already have an active or pending subscription. Manage it from your profile.',
      });
    }

    // 2) Reuse an existing Stripe customer ID if we already have one (even from an old canceled sub)
    let customerId = null;
    const anySub = await Subscription.findOne({ user: user._id }).sort({ createdAt: -1 });
    if (anySub?.stripeCustomerId) {
      customerId = anySub.stripeCustomerId;
    }

    // 3) Create a new Stripe Customer if none exists
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.fullName || undefined,
        metadata: { userId: user._id.toString() },
      });
      customerId = customer.id;
    }

    // 4) Create checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.CLIENT_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/subscription/cancel`,
      metadata: { userId: user._id.toString() },
      billing_address_collection: 'auto',
      allow_promotion_codes: true,
    });

    // 5) Upsert a subscription record (incomplete until webhook confirms)
    await Subscription.findOneAndUpdate(
      { user: user._id },
      {
        $set: {
          user: user._id,
          stripeCustomerId: customerId,
          lastCheckoutSessionId: session.id,
          plan: 'yearly',
          status: 'incomplete',
        },
      },
      { upsert: true, returnDocument: 'after' }   // ← fixed deprecation
    );

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('💥 Subscription checkout error:', error);
    if (error.type === 'StripeInvalidRequestError') {
      return res.status(400).json({ message: 'Invalid request to Stripe. Check Price ID.' });
    }
    res.status(500).json({ message: 'Failed to create checkout session' });
  }
};

// ─── STRIPE CUSTOMER PORTAL ──────────────────────────────────────────
export const createPortalSession = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user: req.user._id,
      status: 'active',
    });

    if (!subscription?.stripeCustomerId) {
      return res.status(400).json({ message: 'No active subscription found.' });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: subscription.stripeCustomerId,
      return_url: `${process.env.CLIENT_URL}/dashboard`,
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('💥 Portal session error:', error);
    res.status(500).json({ message: 'Failed to create portal session' });
  }
};

// ─── VERIFY SESSION AFTER REDIRECT ─────────────────────────────────────
export const verifySubscriptionSession = async (req, res) => {
  try {
    const { session_id } = req.query;
    if (!session_id) {
      return res.status(400).json({ message: 'Session ID required' });
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);
    const userId = session.metadata?.userId;

    if (!userId) {
      return res.status(400).json({ message: 'Invalid session' });
    }

    const subscription = await Subscription.findOne({ user: userId });
    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    // If webhook already processed it
    if (subscription.status === 'active') {
      return res.status(200).json({
        status: 'active',
        currentPeriodEnd: subscription.currentPeriodEnd,
      });
    }

    // Manual fallback (if webhook is delayed / not fired)
    if (session.status === 'complete' && session.payment_status === 'paid') {
      subscription.status = 'active';
      subscription.stripeSubscriptionId = session.subscription;
      subscription.currentPeriodStart = new Date();
      subscription.currentPeriodEnd = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
      await subscription.save();

      await User.findByIdAndUpdate(userId, { isSubscribed: true });

      return res.status(200).json({
        status: 'active',
        currentPeriodEnd: subscription.currentPeriodEnd,
      });
    }

    res.status(200).json({ status: subscription.status });
  } catch (error) {
    console.error('💥 Verify session error:', error);
    res.status(500).json({ message: 'Failed to verify session' });
  }
};

// ─── GET USER SUBSCRIPTION STATUS ──────────────────────────────────────
export const getSubscriptionStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const subscription = await Subscription.findOne({ user: userId });

    if (!subscription) {
      return res.status(200).json({ status: 'none', isSubscribed: false });
    }

    res.status(200).json({
      status: subscription.status,
      plan: subscription.plan,
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,
      isSubscribed: subscription.status === 'active',
      stripeCustomerId: subscription.stripeCustomerId,   // useful for portal
    });
  } catch (error) {
    console.error('💥 Get status error:', error);
    res.status(500).json({ message: 'Failed to fetch subscription status' });
  }
};

// ─── CANCEL SUBSCRIPTION ───────────────────────────────────────────────
export const cancelSubscription = async (req, res) => {
  try {
    const userId = req.user._id;
    const subscription = await Subscription.findOne({
      user: userId,
      status: 'active',
    });

    if (!subscription?.stripeSubscriptionId) {
      return res.status(400).json({ message: 'No active subscription found' });
    }

    // Cancel at period end (graceful)
    await stripe.subscriptions.update(subscription.stripeSubscriptionId, {
      cancel_at_period_end: true,
    });

    subscription.status = 'canceled';
    subscription.canceledAt = new Date();
    await subscription.save();

    await User.findByIdAndUpdate(userId, { isSubscribed: false });

    res.status(200).json({ message: 'Subscription canceled. Access continues until period end.' });
  } catch (error) {
    console.error('💥 Cancel error:', error);
    res.status(500).json({ message: 'Failed to cancel subscription' });
  }
};