import { Outlet } from "react-router-dom";

import ScrollToTop from "../components/common/ScrollToTop";
import Footer from "../components/layout/Footer";
import Navbar from "../components/navigation/Navbar";

export default function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
