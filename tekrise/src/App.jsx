
import { Routes, Route } from "react-router-dom";

// Main Layout

import MainLayout from "./layouts/MainLayout";

// Main Pages

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServicePage from "./pages/ServicePage";
import IndustriesPage from "./pages/IndustriesPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";

// Legal Pages

import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";

// Error Page

import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        {/* Homepage */}

        <Route index element={<HomePage />} />

        {/* Main Pages */}

        <Route
          path="about"
          element={<AboutPage />}
        />

        <Route
          path="services"
          element={<ServicesPage />}
        />

        {/* Dynamic Service Pages */}

        <Route
          path="services/:slug"
          element={<ServicePage />}
        />

        <Route
          path="industries"
          element={<IndustriesPage />}
        />

        <Route
          path="careers"
          element={<CareersPage />}
        />

        <Route
          path="contact"
          element={<ContactPage />}
        />

        {/* Legal Pages */}

        <Route
          path="privacy-policy"
          element={<PrivacyPolicyPage />}
        />

        <Route
          path="terms-and-conditions"
          element={<TermsPage />}
        />

        {/* Invalid Routes */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Route>

    </Routes>
  );
};

export default App;
