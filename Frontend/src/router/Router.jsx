import { createBrowserRouter } from "react-router-dom";
import { Suspense, lazy } from "react";
import App from "../App.jsx";
import AuthRouteGuard from "./authRouteGaurd.jsx";

// ─── Lazy load every page ───
const Home              = lazy(() => import("../Pages/HomePage.jsx"));
const RegisterPage      = lazy(() => import("../Pages/auth/Signup.jsx"));
const LoginPage         = lazy(() => import("../Pages/auth/LoginPage.jsx"));
const About             = lazy(() => import("../Pages/About.jsx"));
const Contact           = lazy(() => import("../Pages/ContactUs.jsx"));
const Locations         = lazy(() => import("../Pages/LocationPage.jsx"));
const ForgetPassword    = lazy(() => import("../Pages/auth/ForgetPassword.jsx"));
const ResetPassword     = lazy(() => import("../Pages/ResetPassword.jsx"));
const Product           = lazy(() => import("../Pages/Product.jsx"));
const ProductDetailPage = lazy(() => import("../Pages/productDetail.jsx"));
const Success           = lazy(() => import("../Pages/success.jsx"));
const SubscriptionSuccess = lazy(() => import("../Pages/SubscrriptionSuccess.jsx")); 
const CheckoutPage      = lazy(() => import("../Pages/Checkout.jsx"));
const OrderConfirmPage  = lazy(() => import("../Pages/orderConfirmPage.jsx"));
const CartPage          = lazy(() => import("../Pages/CartPage.jsx"));
const Profile           = lazy(() => import("../Pages/User Profile/profilePage.jsx"));
const EditProfile       = lazy(() => import("../Pages/EditProfile.jsx"));
const MyOrders          = lazy(() => import("../Pages/User Profile/myOrder.jsx"));
const OrderDetails      = lazy(() => import("../Pages/User Profile/orderDetails.jsx"));
const Whishlist         = lazy(() => import("../Pages/User Profile/wishlistPage.jsx"));
const Security          = lazy(() => import("../Pages/User Profile/Security.jsx"));
const NotificationsPage = lazy(() => import("../Pages/Notification.jsx"));
const CancelPage        = lazy(() => import("../Pages/Cancel.jsx"));
const PrivacyPolicy     = lazy(() => import("../Pages/PrivacyPolicy.jsx"));
const TermsAndConditions     = lazy(() => import("../Pages/Terms&Condition.jsx")); 

const PageSkeleton = () => (
  <div className="page-skeleton">
    <div className="skeleton-line" style={{ width: "100%", height: "240px" }} />
    <div className="skeleton-line" style={{ width: "60%" }} />
    <div className="skeleton-line" style={{ width: "80%" }} />
    <div className="skeleton-line" style={{ width: "45%" }} />
    <div className="skeleton-line" style={{ width: "70%" }} />
  </div>
);

const LazyWrapper = ({ children }) => (
  <Suspense fallback={<PageSkeleton />}>
    {children}
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <LazyWrapper><Home /></LazyWrapper>,
      },
      {
        path: "register",
        element: (
          <AuthRouteGuard>
            <LazyWrapper><RegisterPage /></LazyWrapper>
          </AuthRouteGuard>
        ),
      },
      {
        path: "login",
        element: (
          <AuthRouteGuard>
            <LazyWrapper><LoginPage /></LazyWrapper>
          </AuthRouteGuard>
        ),
      },
      {
        path: "about",
        element: <LazyWrapper><About /></LazyWrapper>,
      },
      {
        path: "subscription/success",
        element: <LazyWrapper><SubscriptionSuccess /></LazyWrapper>,
      },
      {
        path: "contact",
        element: <LazyWrapper><Contact /></LazyWrapper>,
      },
      {
        path: "location",
        element: <LazyWrapper><Locations /></LazyWrapper>,
      },
      {
        path: "forgot-password",
        element: (
          <AuthRouteGuard>
            <LazyWrapper><ForgetPassword isPage={true} /></LazyWrapper>
          </AuthRouteGuard>
        ),
      },
      {
        path: "reset-password",
        element: <LazyWrapper><ResetPassword /></LazyWrapper>,
      },
      {
        path: "product",
        element: <LazyWrapper><Product /></LazyWrapper>,
      },
      {
        path: "product/:id",
        element: <LazyWrapper><ProductDetailPage /></LazyWrapper>,
      },
      {
        path: "success",
        element: <LazyWrapper><Success /></LazyWrapper>,
      },
      {
        path: "checkout",
        element: <LazyWrapper><CheckoutPage /></LazyWrapper>,
      },
      {
        path: "order-confirm",
        element: <LazyWrapper><OrderConfirmPage /></LazyWrapper>,
      },
      {
        path: "cart",
        element: <LazyWrapper><CartPage /></LazyWrapper>,
      },
      {
        path: "profile",
        element: <LazyWrapper><Profile /></LazyWrapper>,
      },
      {
        path: "profile/edit",
        element: <LazyWrapper><EditProfile /></LazyWrapper>,
      },
      {
        path: "orders",
        element: <LazyWrapper><MyOrders /></LazyWrapper>,
      },
      {
        path: "orders/:id",
        element: <LazyWrapper><OrderDetails /></LazyWrapper>,
      },
      {
        path: "wishlist",
        element: <LazyWrapper><Whishlist /></LazyWrapper>,
      },
      {
        path: "security",
        element: <LazyWrapper><Security /></LazyWrapper>,
      },
      {
        path: "notifications",
        element: <LazyWrapper><NotificationsPage /></LazyWrapper>,
      },
      {
        path: "privacy-policy",
        element: <LazyWrapper><PrivacyPolicy /></LazyWrapper>,
      },
      {
        path: "terms",
        element: <LazyWrapper><TermsAndConditions /></LazyWrapper>,
      },
      {
        path: "cancel",
        element: <LazyWrapper><CancelPage /></LazyWrapper>, 
      },
    ],
  },
]);

export default router;