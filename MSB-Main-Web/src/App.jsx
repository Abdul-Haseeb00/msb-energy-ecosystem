import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import MainLayout from "./Layout/MainLayout.jsx";
import MSBHome from "./Pages/MSBHome.jsx";
import LearnMore from "./Pages/Learnmore.jsx";
import TermsAndConditions from "./Pages/TermsAndConditions.jsx";
import PrivacyPolicy from "./Pages/PrivacyPolicy.jsx";
import FAQ from "./Pages/FAQ.jsx";
import "./App.css";

const App = () => {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop /> {/* ← Every route change = scroll to top */}
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<MSBHome />} />
            <Route path="/learn-more" element={<LearnMore />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/faq" element={<FAQ />} />
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  );
};
export default App;
