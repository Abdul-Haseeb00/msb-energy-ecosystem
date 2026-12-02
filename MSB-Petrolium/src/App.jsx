import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ActiveSectionProvider } from "./context/ActiveSectionContext";
import SeoHelmet from "./Components/SeoHelmet";
import Layout from "./Components/Layout/Layout";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <HelmetProvider>
      <ActiveSectionProvider>
        <BrowserRouter>
          <SeoHelmet />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="*" element={<LandingPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ActiveSectionProvider>
    </HelmetProvider>
  );
}

export default App;
