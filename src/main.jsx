import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home from "./pages/Home";
import AboutFounder from "./pages/AboutFounder";
import Projects from "./pages/Projects";
import TelegramChannels from "./pages/TelegramChannels";
import BlogIdeas from "./pages/BlogIdeas";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import "./index.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="/about-founder" element={<AboutFounder />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/telegram-channels" element={<TelegramChannels />} />
          <Route path="/blog-ideas" element={<BlogIdeas />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </HashRouter>
  </React.StrictMode>,
);
