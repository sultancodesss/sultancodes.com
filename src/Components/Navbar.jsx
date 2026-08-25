import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

const NAV_LINKS = [
  { id: "hero-section", label: "Home" },
  { id: "service-section", label: "Services" },
  { id: "activity-section", label: "Activity" },
  { id: "contact-section", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero-section");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  /* ── Shrink navbar on scroll ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Intersection Observer: highlight active section ── */
  useEffect(() => {
    const observers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { threshold: 0.35 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(
        () =>
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        120,
      );
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
      id="main-nav"
    >
      {/* ── Brand ── */}
      <motion.a
        href="#"
        className="nav-brand"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("hero-section");
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="brand-highlight">SULTAN</span>
        <span className="brand-under">_CODES</span>
      </motion.a>

      {/* ── Desktop links ── */}
      <div className="nav-links-desktop">
        {NAV_LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`nav-link ${activeId === id ? "nav-link-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(id);
            }}
          >
            {label}
            {activeId === id && (
              <motion.span
                className="nav-link-indicator"
                layoutId="nav-indicator"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </a>
        ))}

        {/* LaxiMind AI external pill */}
        <a
          href="https://laxi-mind-ai-six.vercel.app/"
          className="nav-link-external"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="ext-dot" />
          LaxiMind AI ↗
        </a>
      </div>

      {/* ── Hamburger ── */}
      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {NAV_LINKS.map(({ id, label }, i) => (
              <motion.a
                key={id}
                href={`#${id}`}
                className={`nav-link-mobile ${activeId === id ? "nav-link-mobile-active" : ""}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(id);
                }}
              >
                {label}
              </motion.a>
            ))}

            <motion.a
              href="https://laxi-mind-ai-six.vercel.app/"
              className="nav-link-mobile nav-link-mobile-ext"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07 }}
            >
              <span className="ext-dot" />
              LaxiMind AI ↗
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
