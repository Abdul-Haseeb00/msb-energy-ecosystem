import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true, 
    unique: true 
  },
  stripeCustomerId: String,
  stripeSubscriptionId: String,
  plan: { 
    type: String, 
    default: 'yearly' 
  },
  status: {
    type: String,
    enum: ['active', 'past_due', 'canceled', 'incomplete'],
    default: 'incomplete'
  },
  currentPeriodStart: Date,
  currentPeriodEnd: Date,
  canceledAt: Date,
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.model('Subscription', subscriptionSchema);