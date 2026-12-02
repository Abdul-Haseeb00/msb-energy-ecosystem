import Stripe from 'stripe';
import { Order } from '../models/Order.js';
import Subscription from '../models/Subscription.js';
import User from '../models/User.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('❌ Webhook signature failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  console.log('🔔 Event type:', event.type);

  try {
    // ─── CHECKOUT SESSION COMPLETED ───────────────────────────────────
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log('📦 checkout.session.completed – session mode:', session.mode);
      console.log('   session.metadata:', session.metadata);
      console.log('   session.subscription:', session.subscription);

      const userId = session.metadata?.userId;

      // ── SUBSCRIPTION MODE ──────────────────────────────────────────
      if (session.mode === 'subscription') {
        console.log('📌 Handling subscription checkout...');

        if (!userId) {
          console.error('❌ No userId in metadata – cannot update DB');
        } else {
          const subscriptionId = session.subscription;
          if (!subscriptionId) {
            console.error('❌ No subscription ID in session – cannot update DB');
          } else {
            try {
              console.log('   Retrieving Stripe subscription...');
              const stripeSub = await stripe.subscriptions.retrieve(subscriptionId);

              // Debug: log the raw Stripe subscription object (first 500 chars)
              console.log('   Stripe sub object:', JSON.stringify(stripeSub, null, 2).slice(0, 500));

              // ── DEFENSIVE TIMESTAMP HANDLING ───────────────────────
              let periodStart = stripeSub.current_period_start;
              let periodEnd   = stripeSub.current_period_end;

              // If missing, use safe defaults (now -> +1 year)
              if (!periodStart) {
                console.warn('⚠️ current_period_start missing, using Date.now()');
                periodStart = Math.floor(Date.now() / 1000);
              }
              if (!periodEnd) {
                console.warn('⚠️ current_period_end missing, using now + 365 days');
                periodEnd = Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60;
              }

              console.log('   Using periodStart:', new Date(periodStart * 1000));
              console.log('   Using periodEnd:',   new Date(periodEnd   * 1000));

              console.log('   Updating Subscription document in MongoDB...');
              const updateResult = await Subscription.findOneAndUpdate(
                { user: userId },
                {
                  $set: {
                    stripeCustomerId: session.customer,
                    stripeSubscriptionId: subscriptionId,
                    status: 'active',
                    plan: 'yearly',
                    currentPeriodStart: new Date(periodStart * 1000),
                    currentPeriodEnd:   new Date(periodEnd   * 1000),
                  },
                },
                { upsert: true, returnDocument: 'after' }   // ✅ fixed deprecation
              );
              console.log('   MongoDB update result:', JSON.stringify(updateResult, null, 2));

              console.log('   Updating User isSubscribed...');
              const userUpdate = await User.findByIdAndUpdate(userId, { isSubscribed: true });
              console.log('   User update result:', userUpdate ? 'Updated' : 'Not found');

              console.log('✅ Subscription activated for user:', userId);
            } catch (innerErr) {
              console.error('💥 Inner subscription error:', innerErr.message);
            }
          }
        }
      }

      // ── PAYMENT MODE (existing order logic) ────────────────────────
      else {
        console.log('💳 Handling one‑time payment...');
        const order = await Order.findOne({ stripeSessionId: session.id });

        if (order) {
          order.payment.status = 'completed';
          order.payment.paid = true;
          order.payment.paidAt = new Date();
          order.payment.transactionId = session.payment_intent;
          order.status = 'confirmed';
          await order.save();
          console.log('🎉 Order confirmed:', order._id);
        } else {
          console.warn('⚠️ Order not found for session:', session.id);
        }
      }
    }

    // ─── SUBSCRIPTION RENEWAL ─────────────────────────────────────────
    else if (event.type === 'invoice.payment_succeeded') {
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription;
      if (!subscriptionId) return res.json({ received: true });

      console.log('💰 Invoice payment succeeded – subscription:', subscriptionId);
      const stripeSub = await stripe.subscriptions.retrieve(subscriptionId);

      // Defensive fallback (though renewals should always have timestamps)
      let periodStart = stripeSub.current_period_start;
      let periodEnd   = stripeSub.current_period_end;
      if (!periodStart) periodStart = Math.floor(Date.now() / 1000);
      if (!periodEnd)   periodEnd   = Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60;

      await Subscription.findOneAndUpdate(
        { stripeSubscriptionId: subscriptionId },
        {
          $set: {
            status: 'active',
            currentPeriodStart: new Date(periodStart * 1000),
            currentPeriodEnd:   new Date(periodEnd   * 1000),
          },
        }
      );
      console.log('🔄 Subscription renewed:', subscriptionId);
    }

    // ─── SUBSCRIPTION PAYMENT FAILED ──────────────────────────────────
    else if (event.type === 'invoice.payment_failed') {
      const invoice = event.data.object;
      if (invoice.subscription) {
        await Subscription.findOneAndUpdate(
          { stripeSubscriptionId: invoice.subscription },
          { $set: { status: 'past_due' } }
        );
        console.log('⚠️ Subscription past_due:', invoice.subscription);
      }
    }

    // ─── SUBSCRIPTION CANCELED ────────────────────────────────────────
    else if (event.type === 'customer.subscription.deleted') {
      const stripeSub = event.data.object;
      const sub = await Subscription.findOneAndUpdate(
        { stripeSubscriptionId: stripeSub.id },
        {
          $set: {
            status: 'canceled',
            canceledAt: new Date(),
          },
        }
      );
      if (sub) {
        await User.findByIdAndUpdate(sub.user, { isSubscribed: false });
      }
      console.log('🗑️ Subscription canceled:', stripeSub.id);
    }

    // ─── ORDER FAILURE ─────────────────────────────────────────────────
    else if (event.type === 'checkout.session.expired' || event.type === 'payment_intent.payment_failed') {
      const session = event.data.object;
      await Order.findOneAndUpdate(
        { stripeSessionId: session.id || session.metadata?.sessionId },
        {
          'payment.status': 'failed',
          status: 'cancelled',
        }
      );
      console.log('❌ Order payment failed/cancelled');
    }

    res.json({ received: true });
  } catch (err) {
    console.error('💥 Webhook processing error:', err);
    // Return 200 so Stripe doesn't retry indefinitely
    res.status(200).json({ received: true, error: err.message });
  }
};