import { Outlet } from "react-router-dom";
import CTASection from "./CTASection";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function AppLayout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <CTASection />
      <Footer />
    </div>
  );
}
