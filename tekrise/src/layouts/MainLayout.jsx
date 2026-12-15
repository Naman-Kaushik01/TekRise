
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">

      <ScrollToTop />

      {/* GLOBAL NAVBAR */}

      <Navbar />

      {/* PAGE CONTENT */}

      <main className="flex-1">

        <Outlet />

      </main>

      {/* GLOBAL FOOTER */}

      <Footer />

    </div>
  );
};

export default MainLayout;
