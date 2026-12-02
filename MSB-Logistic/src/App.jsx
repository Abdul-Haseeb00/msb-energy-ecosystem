import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import MainLayout from "./Components/Layout/MainLayout";
import HomePage from "./Pages/HomePage";
import LearnMore from "./Pages/LearnMore";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about-us", element: <HomePage /> },
      { path: "/service", element: <HomePage /> },
      { path: "/works", element: <HomePage /> },
      { path: "/contact", element: <HomePage /> },
    ],
  },
  {
    path: "/learn-more",
    element: <LearnMore />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}

export default App;
