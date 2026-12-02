import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/Db.js"
import errorHandler from "./Middleware/errorHandler.js"
import productRoute from './routes/Product.route.js'
import authRoutes from "./routes/User/Auth.js"
import cookieParser from "cookie-parser"
import paymentRoute from "./routes/paymentRoute.js"
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/Admin/orderRoutes.js'
import customerRoutes from './routes/Admin/customerRoute.js'
import { handleStripeWebhook } from "./controllers/webHookController.js" // ← Unified controller
import userOrderRoute from './routes/User/orderRoutes.js';
import wishlistRoutes from "./routes/User/userWhishlistRoutes.js";
import securityRoutes from './routes/User/securityRoutes.js'
import notificationRoutes from "./routes/notificationRoutes.js";
import adminDashboardRoutes from "./routes/Admin/adminDashboard.js"
import subscriptionRoutes from "./routes/subscriptionRoutes.js"
import adminSubscriptionRoutes from "./routes/Admin/subscriptionRoutes.js";

dotenv.config()
const URL = process.env.MONGODB_URI
connectDB(URL)

const app = express()
const PORT = process.env.PORT || 3000

// ─── 1. STRIPE WEBHOOK (RAW body must come BEFORE express.json()) ─────
app.post(
    '/api/payment/webhook', 
    express.raw({ type: 'application/json' }), 
    handleStripeWebhook
);

// ─── 2. CORS ──────────────────────────────────────────────────────────
app.use(
	cors({
		origin: ["http://localhost:5173", "http://localhost:5174"],
		methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
		credentials: true,
	}),
)

// ─── 3. GLOBAL BODY PARSERS (AFTER webhook) ───────────────────────────
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── 4. API ROUTES ────────────────────────────────────────────────────
app.use("/api/auth", authRoutes)
app.use("/api/product", productRoute)
app.use("/api/payment", paymentRoute)
app.use('/api/cart', cartRoutes);
app.use('/api/myorders', userOrderRoute);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/security", securityRoutes)
app.use("/api/notifications", notificationRoutes);
app.use("/api/subscription", subscriptionRoutes); // ← NEW: Subscription API

// Admin Routes
app.use('/api/orders', orderRoutes);
app.use('/api/customers', customerRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/subscriptions", adminSubscriptionRoutes);
app.use(errorHandler)

app.listen(PORT, () => {
	console.log(`🚀 Server running at port ${PORT}`)
})