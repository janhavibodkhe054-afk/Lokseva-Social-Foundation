
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

// Common Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";
import LanguageSwitcher from "./components/LanguageSwitcher";
import FloatingContact from "./components/FloatingContact";

// Language Context
import { LanguageProvider } from "./context/LanguageContext";

// Pages
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Initiative from "./pages/Initiative";
import Projects from "./pages/Projects";

/* =========================================
   ANIMATED PAGE ROUTES
========================================= */

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>

      <PageTransition key={location.pathname}>

        <ScrollToTop />

        <Routes location={location}>

          <Route path="/" element={<Home />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/about" element={<About />} />

          <Route
            path="/initiatives"
            element={<Initiative />}
          />

          <Route
            path="/future-projects"
            element={<Projects />}
          />

        </Routes>

      </PageTransition>

    </AnimatePresence>
  );
}

/* =========================================
   MAIN APPLICATION
========================================= */

export default function App() {
  return (
    <LanguageProvider>

      <BrowserRouter>

        <div className="relative flex min-h-screen w-full flex-col">

          {/* ==============================
              GLOBAL NAVBAR
          ============================== */}

          <Navbar />

          {/* ==============================
              MAIN PAGE CONTENT
          ============================== */}

          <div className="flex-1">

            <AnimatedRoutes />

          </div>

          {/* ==============================
              GLOBAL FOOTER
          ============================== */}

          <Footer />

          {/* ==============================
              LEFT SIDE FLOATING CONTACT
              WhatsApp + Call
          ============================== */}

          <FloatingContact />

          {/* ==============================
              RIGHT SIDE LANGUAGE SWITCHER
              English + Marathi
          ============================== */}

          <LanguageSwitcher />

        </div>

      </BrowserRouter>

    </LanguageProvider>
  );
}
