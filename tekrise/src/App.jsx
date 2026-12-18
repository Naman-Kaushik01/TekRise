
import { Routes, Route } from "react-router-dom";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServicePage from "./pages/ServicePage";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import { services } from "./data/services";

const ComingSoon = ({ title }) => {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-surface px-6">

      <div className="text-center">

        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">
          TekRise
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
          {title}
        </h1>

        <p className="text-body mt-5">
          This page is currently under development.
        </p>

      </div>

    </section>
  );
};

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<HomePage />} />

        <Route path="about" element={<AboutPage />} />

        <Route path="services" element={<ServicesPage />}/>

        {/* DYNAMIC SERVICE ROUTES */}

        <Route
          path="services/:slug"
          element={<ServicePage />}
        />

        <Route
          path="industries"
          element={<ComingSoon title="Industries" />}
        />

        <Route
          path="careers"
          element={<ComingSoon title="Careers" />}
        />

        <Route
          path="contact"
          element={<ComingSoon title="Contact Us" />}
        />

        <Route
          path="*"
          element={<ComingSoon title="Page Not Found" />}
        />

      </Route>

    </Routes>
  );
}

export default App;
