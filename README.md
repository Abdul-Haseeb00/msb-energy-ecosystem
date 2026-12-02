# MSB Energy Platform

A multi-application web platform for **MSB Energy Pakistan**. It consists of:

- **ECON LPG**, an LPG cylinder e-commerce system made of a customer storefront, an admin dashboard and a Node.js/MongoDB REST API.
- **Three corporate websites** (MSB Main Web, MSB Logistic, MSB Petroleum) that act as the company's public web presence for the group and its businesses.

> **How this README was produced:** it was written from the source code of the two uploaded folders (`New folder (2)` and `New folder (3)`), which together form one project. Nothing was run, so anything marked *unverified* could not be confirmed from the code alone.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Technologies Used](#technologies-used)
4. [Complete Project Architecture](#complete-project-architecture)
5. [Folder Structure](#folder-structure)
6. [Frontend Overview](#frontend-overview)
7. [Backend Overview](#backend-overview)
8. [Database Structure / Models](#database-structure--models)
9. [API Documentation](#api-documentation)
10. [Installation and Setup](#installation-and-setup)
11. [Environment Variables Configuration](#environment-variables-configuration)
12. [How to Run the Project](#how-to-run-the-project)
13. [Application Workflow](#application-workflow)
14. [Screenshots](#screenshots)
15. [Future Improvements](#future-improvements)
16. [Author / Contributors](#author--contributors)

---

## Project Overview

The code base contains **five separate Vite + React applications and one Express API**, all intended to run side by side during local development.

| App | Folder | Purpose | Talks to backend? |
|---|---|---|---|
| ECON LPG Storefront | `Frontend/` | Customer-facing LPG shop: browse, cart, checkout, Stripe payments, subscription, profile | Yes |
| ECON LPG Admin | `Admin/` | Admin dashboard: orders, products, customers, subscriptions | Yes |
| REST API | `Backend/` | Express 5 + MongoDB API, Stripe, Cloudinary, email | n/a |
| MSB Main Web | `MSB-Main Web/` | Group landing site linking to all MSB businesses, FAQ, legal pages, chat widget | Only the chat widget |
| MSB Logistic | `MSB-Logistic/` | Static marketing site for the logistics business | No |
| MSB Petroleum | `MSB-Petroleum/` | Static marketing site for the petroleum business | No |

The group site (`MSB-Main Web`) links to the other sites through hard-coded `localhost` URLs, which is how the pieces connect to each other.

---

## Key Features

### ECON LPG storefront (`Frontend/`)
- Product listing, product detail and similar-product suggestions.
- Three order types per cart line: **purchase**, **refill** and **exchange**.
- Cart for logged-in users, with guest cart sync after login (`/cart/sync`).
- Wishlist.
- Checkout with **Stripe Checkout** (card, currency PKR) or **cash on delivery** (`/myorders`).
- Yearly **subscription** via Stripe, with a status page, cancel, and Stripe billing-portal access.
- Authentication: email + password with OTP email verification, Google sign-in, forgot/reset password.
- User profile (with photo upload), order history and order details, security settings (change password, update primary email, add/remove recovery email, notification preferences, delete account).
- In-app notifications (list, mark read, mark all read, unread count).
- Static pages: About, Contact (form posts to Web3Forms), Locations (Google Maps embeds), Privacy Policy, Terms.
- SEO via `react-helmet-async`; lazy-loaded routes.

### Admin dashboard (`Admin/`)
- Dashboard statistics, chart data and recent orders, including a quarterly sales target.
- Product management: list, add (with up to 5 images), edit, delete, activate/deactivate.
- Order management: list, details, update order status and payment status.
- Customer management: list, details, edit, block/unblock.
- Subscription list.
- Admin login is protected by a **one-time password sent by email** (10 min expiry, 60 s resend cooldown, max 5 attempts).

### Backend (`Backend/`)
- JWT access token (15 min) and refresh token (7 days), both stored in **HTTP-only cookies**.
- Request validation (`express-validator`), Cloudinary image uploads (`multer`), transactional email (`nodemailer`).
- Stripe webhook handling for one-time payments and subscription lifecycle events.
- Seed scripts for an admin user and sample products.

### MSB corporate sites
- Responsive marketing pages with SEO metadata (`react-helmet-async`).
- Main Web: company overview, learn-more page, FAQ, terms, privacy, and a floating chat widget (FAQ, AI chat, contact, about).
- Logistic and Petroleum: single-page landing sites with scroll-spy navigation.

---

## Technologies Used

| Area | Technology |
|---|---|
| Frontend (all apps) | React 19, Vite (7 and 8, depending on the app), React Router 7, Tailwind CSS 4 (`@tailwindcss/vite`), lucide-react |
| Storefront extras | axios, framer-motion, react-hot-toast, sweetalert2, `@react-oauth/google`, react-helmet-async |
| Admin extras | axios, recharts |
| Marketing sites extras | react-helmet-async (`react-helmet` also in Petroleum), react-icons (Logistic, Petroleum) |
| Backend | Node.js (ES modules), Express 5, Mongoose 9 |
| Database | MongoDB |
| Auth | JSON Web Tokens (`jsonwebtoken`), `bcrypt` / `bcryptjs`, Google OAuth (`google-auth-library`), cookie-parser |
| Payments | Stripe (Checkout sessions, subscriptions, billing portal, webhooks) |
| File storage | Cloudinary (`cloudinary`, `multer-storage-cloudinary`) |
| Email | Nodemailer over SMTP |
| Forms | Web3Forms (contact form on the storefront) |
| Tooling | ESLint 9, `concurrently` (root `package.json`) |

---

## Complete Project Architecture

```
                         ┌──────────────────────────┐
                         │  MSB Main Web (group)    │
                         │  links to the sites below│
                         └──┬──────────┬─────────┬──┘
                            │          │         │
              ┌─────────────▼─┐  ┌─────▼──────┐  ┌▼───────────────────┐
              │ MSB Logistic  │  │ MSB        │  │ ECON LPG Storefront │
              │ (static)      │  │ Petroleum  │  │ (Frontend/, :5173)  │
              └───────────────┘  │ (static)   │  └──────────┬──────────┘
                                 └────────────┘             │ axios, cookies
                                                            │
        ┌─────────────────────────┐                         │
        │ ECON LPG Admin          │      HTTP + cookies     │
        │ (Admin/, :5174)         ├─────────────────────────┤
        └─────────────────────────┘                         │
                                              ┌─────────────▼────────────┐
                                              │ Express API (Backend/)   │
                                              │ http://localhost:3000/api│
                                              └──┬───────┬───────┬───────┘
                                                 │       │       │
                                        ┌────────▼┐  ┌───▼────┐  ├────────────┐
                                        │ MongoDB │  │ Stripe │  │ Cloudinary │
                                        └─────────┘  └────────┘  └────────────┘
                                                         ▲         SMTP (email)
                                           webhook ──────┘
                                    POST /api/payment/webhook
```

Key architectural facts, all taken from the code:

- The storefront and the admin app are **separate React apps** that call the **same API** with `withCredentials: true`. The API base URL is hard-coded to `http://localhost:3000/api` in both `axiosInstance.js` files.
- Auth is **cookie based** (`accessToken` and `refreshToken`). On a 401 the clients call `POST /api/auth/refresh-token` and retry.
- The backend only allows CORS from `http://localhost:5173` and `http://localhost:5174`.
- The Stripe webhook route is registered **before** `express.json()` so it receives the raw body for signature verification.
- Backend layering: `routes → (middleware: auth / validate / upload) → controllers → Mongoose models`.

---

## Folder Structure

The two uploads each contain a top-level folder. **To run the root scripts as intended, place the three `MSB-*` folders from `New folder (3)` next to `Frontend/`, `Admin/` and `Backend/` from `New folder (2)`**, as shown below.

```
msb-energy/                          ← New folder (2)  (root package.json: "msb-energy")
├── package.json                     # Root scripts using `concurrently`
├── Backend/
│   ├── server.js                    # Express app, CORS, routes, Stripe webhook
│   ├── config/
│   │   ├── Db.js                    # Mongoose connection
│   │   ├── Cloudinary.js            # Cloudinary + multer storages (products, user_profiles)
│   │   └── emailConfig.js           # Nodemailer SMTP transport
│   ├── controllers/
│   │   ├── User/                    # auth, orders, security, subscription, wishlist
│   │   ├── Admin/                   # dashboard, customers, orders, subscriptions
│   │   ├── addProduct.admin.js      # product CRUD and listing
│   │   ├── cartController.js
│   │   ├── notificationController.js
│   │   ├── paymentController.js     # Stripe checkout session (one-time)
│   │   └── webHookController.js     # Stripe webhook events
│   ├── models/                      # Cart, Order, Subscription, User, Wishlist, notification, product
│   ├── routes/                      # Route files (see API Documentation)
│   ├── Middleware/                  # Auth.js, validate.js, errorHandler.js, uploadMiddleware.js
│   ├── Helper/                      # jwtConfig, sendEmail, createNotification, authHelper
│   ├── validator/                   # express-validator rules (product, user)
│   ├── scripts/                     # seedAdmin.js, seedProducts.js
│   └── seed-images/                 # Sample cylinder images used by seedProducts.js
├── Frontend/                        # ECON LPG storefront (Vite + React)
│   ├── index.html
│   ├── public/                      # Favicons, web manifest
│   └── src/
│       ├── main.jsx                 # Providers: Helmet, Google OAuth, Auth, Cart, Product
│       ├── router/                  # createBrowserRouter + AuthRouteGuard
│       ├── API/                     # axios instance + one module per API area
│       ├── context/                 # authContext, cartContext, productContext
│       ├── Pages/                   # Route-level pages (+ auth/ and "User Profile/")
│       ├── Components/              # Header, Footer, Hero, Modals/, Buttons/, Loaders/ ...
│       ├── Layouts/ hooks/ assets/
│       └── .env                     # Located inside src/
├── Admin/                           # ECON LPG admin dashboard (Vite + React)
│   └── src/
│       ├── main.jsx · App.jsx · router/Router.jsx
│       ├── context/authContext.jsx
│       ├── Components/
│       │   ├── API/                 # axios instance + API modules
│       │   ├── Pages/               # Dashboard, Product, AddProduct, OrderList, OrderDetails, CustomerList, customerDetails, Subscription, verifyLogin
│       │   ├── Layouts/ Loaders/ Common/
│       └── Modal/                   # Confirm / delete / edit / visibility modals
├── MSB-Logistic/                    ← from New folder (3)
├── MSB-Main Web/                    ← from New folder (3)
└── MSB-Petroleum/                   ← from New folder (3)
```

### Purpose of important files

| File | Purpose |
|---|---|
| `Backend/server.js` | Boots Express, connects MongoDB, mounts all routers, registers the Stripe webhook first |
| `Backend/Middleware/Auth.js` | `isAuthenticated`: reads the `accessToken` cookie, loads the user and rejects inactive users |
| `Backend/Helper/jwtConfig.js` | Creates and verifies access/refresh tokens |
| `Backend/controllers/webHookController.js` | Marks orders paid, activates, renews, fails or cancels subscriptions |
| `Backend/scripts/seedAdmin.js` | Creates the first admin user |
| `Backend/scripts/seedProducts.js` | Uploads `seed-images/` to Cloudinary and inserts sample products |
| `Frontend/src/API/axiosInstance.js` | Shared axios instance (`baseURL`, cookies) |
| `Frontend/src/context/authContext.jsx` | Session state, silent refresh, redirect of admins to the admin app |
| `Frontend/src/context/cartContext.jsx` | Guest and server cart handling |
| `Admin/src/context/authContext.jsx` | Admin session, refresh handling, redirect to the storefront login when unauthenticated |
| `MSB-Main Web/src/Components/ChatWidget.jsx` | Floating chat (FAQ, AI chat, contact, about) |

---

## Frontend Overview

### ECON LPG Storefront (`Frontend/`, port 5173)

Router: `createBrowserRouter`, every page lazy-loaded.

| Route | Page |
|---|---|
| `/` | Home |
| `/product`, `/product/:id` | Product list and detail |
| `/cart`, `/checkout`, `/order-confirm` | Cart and checkout flow |
| `/success`, `/cancel` | Stripe one-time payment return pages |
| `/subscription/success` | Stripe subscription return page |
| `/login`, `/register`, `/forgot-password`, `/reset-password` | Auth pages (the first three are wrapped in `AuthRouteGuard`) |
| `/profile`, `/profile/edit`, `/orders`, `/orders/:id`, `/wishlist`, `/security`, `/notifications` | Account area |
| `/about`, `/contact`, `/location`, `/privacy-policy`, `/terms` | Info pages |

`AuthRouteGuard` redirects `/login`, `/register` and `/forgot-password` to `/` on **desktop** and renders them only on **mobile**. On desktop the same flows are handled by modals in `Components/Modals/` (login, register, forgot password, OTP).

State management uses React Context (`authContext`, `cartContext`, `productContext`). There is no Redux.

### Admin Dashboard (`Admin/`, port 5174)

| Route | Page |
|---|---|
| `/` | Dashboard (stats, chart, recent orders) |
| `/products`, `/add-product` | Product list and creation |
| `/orders`, `/admin/orders/:id` | Orders and order details |
| `/customer`, `/admin/customers/:id` | Customers and customer details |
| `/subscription` | Subscriptions |

The admin app has **no login page of its own**. Admins sign in through the storefront (email, password, then an emailed OTP). When the session is missing, the admin app redirects to `http://localhost:5173?showLogin=true`.

### MSB Main Web (`MSB-Main Web/`)

| Route | Page |
|---|---|
| `/` | Group landing page (`MSBHome`) |
| `/learn-more` | Learn more |
| `/faq`, `/terms-and-conditions`, `/privacy-policy` | FAQ and legal pages |

### MSB Logistic (`MSB-Logistic/`) and MSB Petroleum (`MSB-Petroleum/`)

Both are single-page landing sites with scroll-spy navigation (`useScrollSpy`, `ActiveSectionContext`). Logistic maps `/`, `/about-us`, `/service`, `/works` and `/contact` to the home page, and has a separate `/learn-more` page. Petroleum renders its landing page for every path.

---

## Backend Overview

- **Runtime / framework:** Node.js ES modules, Express 5, entry point `Backend/server.js`.
- **Default port:** `3000` (`PORT` env var overrides).
- **Auth model:** access token (15 min) and refresh token (7 days) in HTTP-only cookies. `secure` is enabled only when `NODE_ENV=production`. `sameSite` is `lax` for most cookies and `strict` for some (signup OTP verification and token refresh).
- **Roles:** `customer` and `admin` (`User.role`).
- **Admin login:** after password verification the API emails a hashed OTP, and the session cookies are issued only after `POST /api/auth/admin/verify-otp`.
- **Uploads:** `multer` with Cloudinary storage. Product images go to the `products` folder (max 5 files per request, field name `images`). Profile photos go to `user_profiles` (resized to 500×500).
- **Payments:**
  - One-time: `POST /api/payment/create-session` creates a Stripe Checkout session (currency `pkr`) and a pending `Order`. The webhook marks it paid and `confirmed`.
  - Subscription: Stripe Checkout in `subscription` mode with `STRIPE_YEARLY_PRICE_ID`. The webhook activates, renews, marks past due, or cancels it.
- **Notifications:** created in-app through `createNotification` (types: order placed, confirmed, shipped, out for delivery, delivered, cancelled, welcome, password changed).
- **Error handling:** a central `errorHandler` returns `{ code, success, message, stack }` (the stack trace is always included).

---

## Database Structure / Models

Database: **MongoDB** via Mongoose. The seed scripts use the database name `econLPG`.

### `User`
| Field | Type / notes |
|---|---|
| `fullName`, `email` (unique, lowercase), `phone`, `profilePhoto` | strings |
| `password` | string, min length 8, `select: false` |
| `role` | `customer` (default) or `admin` |
| `authProvider` | `local` or `google`; `googleId` (unique, sparse) |
| `isVerified`, `isActive`, `isSubscribed` | booleans |
| `recoveryEmail` | optional string |
| `verification`, `passwordReset`, `adminOtp` | hidden sub-documents for OTP / reset tokens and attempts |
| `subscription` | ref → `Subscription` |
| `address` | `{ street, city, country }` |
| `notificationPrefs` | `{ loginAlerts, passwordChangeAlerts }` |
| `lastLoginAt`, timestamps | dates |

### `product`
| Field | Notes |
|---|---|
| `name`, `description`, `sku` (unique, uppercased) | |
| `category` | `Domestic` or `Commercial` |
| `capacityKg`, `cylinderPrice`, `deliveryCharges`, `exchangePrice` | numbers; all required |
| `stockFull`, `stockEmpty`, `lowStockThreshold` | inventory |
| `allowRefill`, `allowExchange` | booleans |
| `isFeatured`, `isBestSeller`, `isNewArrival`, `isHot` | marketing flags |
| `status` | `Available`, `Out of Stock`, `Discontinued` |
| `isActive`, `images[]` (Cloudinary URLs), `lastStockUpdatedAt` | |

A unique compound index on `{ category, capacityKg }` prevents duplicate product types.

### `Cart`
One cart per user (`user` unique). `items[]`: `productId`, `name`, `price`, `quantity` (min 1), `image`, `orderType` (`purchase`, `refill`, `exchange`).

### `Order`
- `orderNumber` (unique), `stripeSessionId` (unique, sparse), `user`
- `shippingAddress`: `firstName`, `lastName`, `email`, `phone`, `street`, `city`, `postcode`
- `items[]`: `productId`, `name`, `quantity`, `price`, `deliveryCharge`, `image`, `orderType`
- `totals`: `subtotal`, `deliveryCharge`, `grandTotal`
- `payment`: `method` (`stripe`, `cod`, `bank_transfer`), `transactionId`, `status` (`pending`, `completed`, `failed`, `refunded`), `paid`, `paidAt`
- `status`: `pending`, `processing`, `confirmed`, `shipped`, `delivered`, `cancelled`, `returned`
- `history[]`: a status entry is pushed automatically whenever `status` changes (pre-save hook)

### `Subscription`
`user` (unique), `stripeCustomerId`, `stripeSubscriptionId`, `plan` (default `yearly`), `status` (`active`, `past_due`, `canceled`, `incomplete`), `currentPeriodStart`, `currentPeriodEnd`, `canceledAt`, `createdAt`.

### `Wishlist`
One per user. `items[]`: `productId`, `addedAt`.

### `notification` (model name `Notification`)
`userId`, `type` (enum), `title`, `message`, `link`, `isRead`, timestamps.

---

## API Documentation

Base URL (local): `http://localhost:3000/api`

**Auth legend:** 🔓 public, 🔒 requires login (`isAuthenticated`), 👑 requires login **and** `role === "admin"`, ⚠️ *intended to be admin-only but has no authentication in the code*.

### Authentication: `/api/auth`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/signup` | 🔓 | Register and send a verification OTP |
| POST | `/verify-otp` | 🔓 | Verify the email OTP, log the user in |
| POST | `/resend-otp` | 🔓 | Resend the verification OTP |
| POST | `/login` | 🔓 | Email/password login (admins receive an OTP instead of cookies) |
| POST | `/google` | 🔓 | Google sign-in with an `idToken` |
| POST | `/forgot-password` | 🔓 | Send a password reset email |
| POST | `/reset-password` | 🔓 | Reset the password with a token |
| POST | `/admin/verify-otp` | 🔓 | Complete admin login with the emailed OTP |
| POST | `/admin/resend-otp` | 🔓 | Resend the admin OTP |
| POST | `/logout` | 🔓 | Clear auth cookies |
| GET | `/me` | 🔒 | Current user |
| PATCH | `/profile` | 🔒 | Update profile (multipart, field `profilePhoto`) |
| POST | `/refresh-token` | 🔓 (uses refresh cookie) | Issue a new access token |

### Products: `/api/product`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/add` | ⚠️ | Create a product (multipart, field `images`, max 5) |
| GET | `/products` | 🔓 | List products |
| GET | `/similar` | 🔓 | Similar products |
| GET | `/:id` | 🔓 | Single product |
| PUT | `/update-product/:id` | ⚠️ | Update a product |
| DELETE | `/delete-product/:id` | ⚠️ | Delete a product |
| PATCH | `/toggle-product/:id` | ⚠️ | Activate / deactivate a product |

### Cart: `/api/cart` (all 🔒)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Get cart |
| POST | `/add` | Add item (`productId`, `quantity`, `orderType`) |
| PATCH | `/item/:itemId` | Update quantity |
| DELETE | `/item/:itemId` | Remove item |
| POST | `/sync` | Merge a guest cart (`guestItems`) after login |

### Orders (customer): `/api/myorders` (all 🔒)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/my-orders?page=&limit=` | Paginated order history |
| GET | `/my-orders/:id` | Order details (own orders only) |
| POST | `/` | Create an order (defaults to cash on delivery) |

### Payments: `/api/payment`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/create-session` | 🔓 | Create a Stripe Checkout session and a pending order |
| POST | `/webhook` | Stripe signature | Stripe webhook (raw body) |

Handled webhook events: `checkout.session.completed`, `invoice.payment_succeeded`, `invoice.payment_failed`, `customer.subscription.deleted`, `checkout.session.expired`, `payment_intent.payment_failed`.

### Subscription: `/api/subscription`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/create-checkout-session` | 🔒 | Start the yearly subscription checkout |
| GET | `/status` | 🔒 | Current subscription status |
| POST | `/cancel` | 🔒 | Cancel the subscription |
| POST | `/portal` | 🔒 | Open the Stripe billing portal |
| GET | `/verify-session?session_id=` | 🔓 | Verify a completed checkout session |

### Wishlist: `/api/wishlist` (all 🔒)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Get wishlist |
| POST | `/` | Add a product (`productId`) |
| DELETE | `/:productId` | Remove a product |

### Security: `/api/security` (all 🔒)

| Method | Endpoint | Purpose |
|---|---|---|
| PATCH | `/change-password` | Change password |
| PATCH | `/update-primary-email` | Change primary email |
| POST | `/add-recovery-email` | Add a recovery email |
| DELETE | `/remove-recovery-email` | Remove the recovery email |
| PATCH | `/notification-preferences` | Update alert preferences |
| DELETE | `/delete-account` | Delete the account |

### Notifications: `/api/notifications` (all 🔒)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | List notifications (`page`, `limit`) |
| GET | `/unread-count` | Unread count |
| PATCH | `/:id/read` | Mark one as read |
| PATCH | `/read-all` | Mark all as read |

### Admin: orders `/api/orders`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/admin` | ⚠️ | List all orders |
| GET | `/:id` | ⚠️ | Order details |
| PUT | `/:id/status` | ⚠️ | Update order status |
| PUT | `/:id/payment-status` | ⚠️ | Update payment status |

### Admin: customers `/api/customers`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/` | ⚠️ | List customers |
| GET | `/:id` | ⚠️ | Customer details with order history |
| PUT | `/:id` | ⚠️ | Update customer |
| PUT | `/:id/status` | ⚠️ | Block / unblock customer |

### Admin: dashboard and subscriptions

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/admin/dashboard/stats` | 👑 | Dashboard statistics, including quarterly target progress |
| GET | `/api/admin/dashboard/chart?period=` | 👑 | Chart data |
| GET | `/api/admin/dashboard/recent-orders` | 👑 | Recent orders |
| GET | `/api/admin/subscriptions` | 🔒 (no admin check) | All subscriptions |

### Other
- `Backend/routes/User/authRefresh.js` defines `POST /refresh` but is **not mounted** in `server.js`. The clients actually use `/auth/refresh-token`.
- Chat endpoint `POST http://localhost:3001/api/chat` is called by the MSB Main Web chat widget, but **no such service exists in the uploaded code** (see below).

---

## Installation and Setup

### Prerequisites
- Node.js (a version supported by Express 5, Vite 7/8 and Mongoose 9; the code does not pin one, so use a current LTS)
- npm
- A running **MongoDB** instance (local or Atlas)
- Accounts and credentials for **Stripe**, **Cloudinary**, an **SMTP** provider and a **Google OAuth** client (needed for the corresponding features)

### 1. Arrange the folders

Combine the two uploads into one directory (`msb-energy/`), as shown in [Folder Structure](#folder-structure): put `MSB-Logistic`, `MSB-Main Web` and `MSB-Petroleum` next to `Backend`, `Frontend` and `Admin`.

### 2. Install dependencies

Each app has its own `package.json`, so install in each folder:

```bash
# Root (provides `concurrently`)
npm install

# Backend
cd Backend && npm install && cd ..

# ECON LPG apps
cd Frontend && npm install && cd ..
cd Admin && npm install && cd ..

# MSB sites
cd "MSB-Main Web" && npm install && cd ..
cd MSB-Logistic && npm install && cd ..
cd MSB-Petroleum && npm install && cd ..
```

### 3. Database setup

No schema migration is needed, since Mongoose creates collections and indexes on first use. Ensure MongoDB is running, then set `MONGODB_URI` in `Backend/.env`.

> ⚠️ **The seed scripts ignore `MONGODB_URI`**. Both `seedAdmin.js` and `seedProducts.js` hard-code `mongodb://localhost:27017/econLPG`. If your API uses a different database, edit the scripts first or the seeded data will land in a different database than the one the API reads.

Optional seed data (run from `Backend/`):

```bash
node scripts/seedAdmin.js      # creates the first admin user
node scripts/seedProducts.js   # uploads seed-images/ to Cloudinary and inserts sample products
```

- `seedAdmin.js` contains a **hard-coded admin email and password**. Read the file, change both before running it, and change the password after first login. The email must be one you can receive mail at, because admin login requires an emailed OTP.
- `seedProducts.js` needs working Cloudinary credentials, and it **deletes any existing product with the same `category` and `capacityKg`** before inserting.

### 4. Stripe webhook (for payments and subscriptions)

For local development, forward Stripe events to the API with the Stripe CLI and copy the printed signing secret into `STRIPE_WEBHOOK_SECRET`:

```bash
stripe listen --forward-to localhost:3000/api/payment/webhook
```

You also need a recurring yearly **Price** in Stripe, whose ID goes in `STRIPE_YEARLY_PRICE_ID`.

---

## Environment Variables Configuration

### `Backend/.env` (file is **not included** in the upload, create it)

The variable names below were found by searching the source. Values must be supplied by you; never commit real values.

| Variable | Required for | Notes |
|---|---|---|
| `MONGODB_URI` | API startup | Used by `server.js` |
| `PORT` | optional | Defaults to `3000` |
| `NODE_ENV` | optional | `production` turns on `secure` cookies |
| `JWT_SECRET` | auth | Signs access tokens |
| `JWT_REFRESH_SECRET` | auth | Signs refresh tokens |
| `CLIENT_URL` | Stripe redirects, emails | Storefront URL, e.g. `http://localhost:5173` |
| `GOOGLE_CLIENT_ID` | Google sign-in | Also needs `GOOGLE_CLIENT_SECRET` |
| `GOOGLE_CLIENT_SECRET` | Google sign-in | |
| `STRIPE_SECRET_KEY` | payments | |
| `STRIPE_WEBHOOK_SECRET` | payments | From the Stripe CLI or the Stripe dashboard |
| `STRIPE_YEARLY_PRICE_ID` | subscription | |
| `CLOUDINARY_CLOUD_NAME` | image upload | |
| `CLOUDINARY_API_KEY` | image upload | |
| `CLOUDINARY_API_SECRET` | image upload | |
| `SMTP_HOST` | email | |
| `SMTP_PORT` | email | Defaults to `587` |
| `SMTP_USER` | email | |
| `SMTP_PASS` | email | |
| `SMTP_FROM` | email | Sender address |
| `APP_NAME` | email | Sender display name |
| `QUARTERLY_TARGET` | dashboard | Optional, defaults to `500000` |
| `MONGO_URI` | seed script only | Only printed to the console by `seedAdmin.js`, not used to connect |

Example skeleton (placeholders only):

```env
MONGODB_URI=mongodb://localhost:27017/econLPG
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

JWT_SECRET=<long-random-string>
JWT_REFRESH_SECRET=<another-long-random-string>

GOOGLE_CLIENT_ID=<google-oauth-client-id>
GOOGLE_CLIENT_SECRET=<google-oauth-client-secret>

STRIPE_SECRET_KEY=<stripe-secret-key>
STRIPE_WEBHOOK_SECRET=<stripe-webhook-signing-secret>
STRIPE_YEARLY_PRICE_ID=<stripe-price-id>

CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>

SMTP_HOST=<smtp-host>
SMTP_PORT=587
SMTP_USER=<smtp-user>
SMTP_PASS=<smtp-password>
SMTP_FROM=<sender-address>
APP_NAME=<sender-display-name>

QUARTERLY_TARGET=500000
```

### Frontend variables

| Variable | App | Purpose |
|---|---|---|
| `VITE_ADMIN_URL` | `Frontend` | URL the storefront redirects admins to after login. Falls back to `http://localhost:5174` |

The uploaded `Frontend/src/.env` contains `VITE_ADMIN_URL`. Vite reads `.env` files from the project root (`Frontend/`), **not** from `src/`, so that file is currently ignored. Move it to `Frontend/.env` for it to take effect.

The following are **hard-coded in source**, not read from environment variables. Change them in code before deploying:

| Value | Location |
|---|---|
| API base URL `http://localhost:3000/api` | `Frontend/src/API/axiosInstance.js`, `Admin/src/Components/API/axiosInstance.js` |
| `http://localhost:5173` / `http://localhost:5174` | `Frontend/src/context/authContext.jsx`, `Admin/src/context/authContext.jsx`, `Backend/server.js` (CORS) |
| Google OAuth **client ID** | `Frontend/src/main.jsx` (public ID, but should match `GOOGLE_CLIENT_ID` on the backend) |
| Web3Forms **access key** | `Frontend/src/Components/ContactForm.jsx` |
| Chat API `http://localhost:3001/api/chat` | `MSB-Main Web/src/Components/ChatWidget.jsx` |
| Sister-site links `localhost:5173`, `5175`, `5177` | `MSB-Main Web/src/Pages/MSBHome.jsx` |

---

## How to Run the Project

### Option A: run apps individually (recommended; works on any OS)

Use a separate terminal for each.

```bash
# 1. API (http://localhost:3000)
cd Backend && node server.js

# 2. ECON LPG storefront (http://localhost:5173)
cd Frontend && npm run dev -- --port 5173

# 3. ECON LPG admin (http://localhost:5174)
cd Admin && npm run dev -- --port 5174

# 4. MSB sites (ports chosen to match the links in MSBHome.jsx)
cd "MSB-Petroleum" && npm run dev -- --port 5175
cd "MSB-Logistic"  && npm run dev -- --port 5177
cd "MSB-Main Web"  && npm run dev -- --port 5176
```

The storefront and admin ports **must** be 5173 and 5174, because the backend CORS allow-list and the cross-app redirects use those exact origins. The Main Web port (5176 above) is a free choice, since nothing in the code references it.

`Backend/package.json` has no `start` or `dev` script, so the API is started with `node server.js`. No `--watch` flag is configured.

### Option B: root `npm run dev`

The root `package.json` runs all apps with `concurrently`. It **will not work as-is** because its `cd` targets do not match the real folder names:

| Script | Root script targets | Actual folder |
|---|---|---|
| `main` | `frontend` | `Frontend` |
| `backend` | `backend` | `Backend` |
| `petroleum` | `MSB-Petrolium` | `MSB-Petroleum` |
| `main_web` | `MSB-Main-Web` | `MSB-Main Web` |

This works on Windows (case-insensitive) only for the first two, and fails for the last two on every OS. Fix the script names, or use Option A. Also note that without explicit `--port` flags, Vite assigns ports in start order, which will not match the hard-coded ones.

### Other scripts (every Vite app)

```bash
npm run build     # production build
npm run preview   # preview the build
npm run lint      # ESLint
```

### First-time admin access
1. Seed an admin (see [Database setup](#3-database-setup)) with an email you control.
2. Open the storefront and log in with the admin credentials.
3. Enter the OTP emailed to the admin address. You are then redirected to the admin app.

---

## Application Workflow

### Customer purchase (card)
1. User browses products (`GET /product/products`), adds items to the cart (`POST /cart/add`). Guest items are merged after login (`POST /cart/sync`).
2. On checkout the storefront calls `POST /payment/create-session`. The API creates a Stripe Checkout session and a **pending** order, then returns the Stripe URL.
3. The user pays on Stripe and is returned to `/success`.
4. Stripe calls `POST /payment/webhook`. The order becomes `confirmed` with payment `completed`.
5. The user follows the order in `/orders` and `/orders/:id`.

### Customer purchase (cash on delivery)
`POST /myorders` creates an order with payment method `cod` (default) and status `pending`.

### Subscription
`POST /subscription/create-checkout-session` → Stripe → `/subscription/success?session_id=…` → `GET /subscription/verify-session`, with the webhook setting the subscription `active` and `User.isSubscribed = true`. Cancellation and the billing portal are available from the profile area.

### Admin
1. Login → emailed OTP → `POST /auth/admin/verify-otp` → cookies issued → redirect to the admin app.
2. The admin manages products, orders (status and payment status), customers (edit, block) and views the dashboard and subscriptions.

### Token refresh
When an API call returns 401, both clients call `POST /auth/refresh-token` once (requests are queued behind a single refresh promise) and retry. If refresh fails the user is sent to login.

### Corporate sites
`MSB-Main Web` links to the other sites. Logistic and Petroleum are self-contained marketing pages.
---

## Future Improvements

Suggestions, not features that exist today:

- Fix file-name casing and the root scripts, add `start`/`dev` scripts to the backend, and add a single `docker-compose.yml` for MongoDB plus the API.
- Provide the missing `/api/chat` service (or remove the AI tab), and add stock decrement on order placement.
- Add automated tests, a CI pipeline and rate limiting on auth endpoints.
- Remove the dead admin API calls and unused files.

---

## Author / Contributors

**Abdul Haseeb**  
Software Engineer | MERN Stack Developer

Project developed for MSB Energy Pakistan (Pvt.) Ltd.

Repository: `msb-energy-platform`
