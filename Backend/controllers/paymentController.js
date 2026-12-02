import Stripe from 'stripe';
import { Order } from '../models/Order.js';
import Product from '../models/product.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
    try {
        const { items, userId, shippingAddress, email, totals } = req.body;

        console.log("Starting Checkout Session Creation...");
        console.log("User ID:", userId);
        console.log("Shipping Address for:", shippingAddress?.firstName);

        if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
            return res.status(400).json({ message: "Shipping address is required." });
        }

        let lineItems = [];
        let dbItems = [];
        let subtotal = 0;

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.productId} not found` });
            }

            const unitPrice = item.price; 

            lineItems.push({
                price_data: {
                    currency: "pkr",
                    product_data: {
                        name: `${product.name} (${item.orderType})`,
                        images: product.images?.length ? [product.images[0]] : [],
                    },
                    unit_amount: unitPrice * 100, 
                },
                quantity: item.quantity,
            });

            dbItems.push({
                productId: product._id,
                name: product.name,
                quantity: item.quantity,
                price: unitPrice,
                orderType: item.orderType,
                image: product.images?.[0] || ""
            });

            subtotal += unitPrice * item.quantity;
        }

        const deliveryCharge = totals?.deliveryCharge || 0;
        const grandTotal = subtotal + deliveryCharge;

        console.log("💳 Requesting Stripe Session...");
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: lineItems,
            mode: "payment",
            success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
            customer_email: email,
            metadata: {
                userId: userId.toString(),
            }
        });
        console.log("Stripe Session Created:", session.id);

        console.log("Creating Order in Database...");
        const newOrder = await Order.create({
            orderNumber: `MSB-${Date.now()}`,
            user: userId,
            stripeSessionId: session.id,
            items: dbItems,
            shippingAddress: {
                firstName: shippingAddress.firstName,
                lastName: shippingAddress.lastName,
                email: shippingAddress.email || email,
                phone: shippingAddress.phone,
                street: shippingAddress.street,
                city: shippingAddress.city,
                postcode: shippingAddress.postcode
            },
            totals: {
                subtotal: subtotal,
                deliveryCharge: deliveryCharge,  
                grandTotal: grandTotal
            },
            payment: {
                method: "stripe",
                status: "pending",
                paid: false
            },
            status: "pending"
        });

        console.log(" Order Saved Successfully! Order ID:", newOrder._id);

        res.status(200).json({ url: session.url, orderId: newOrder._id });

    } catch (error) {
        console.error(" CRITICAL ERROR in createCheckoutSession:", error.stack);
        res.status(500).json({ message: error.message });
    }
};