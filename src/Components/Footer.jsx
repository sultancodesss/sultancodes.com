import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faYoutube,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";

const NAV_COLS = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", id: "hero-section" },
      { label: "About", id: "about-section" },
      { label: "Projects", id: "projects-section" },
      { label: "Experience", id: "experience-section" },
      { label: "Contact", id: "contact-section" },
    ],
  },
  {
    heading: "Featured Projects",
    links: [
      {
        label: "Loop AI ↗",
        href: "https://loop-1-xi.vercel.app/",
        external: true,
      },
      {
        label: "LexiMind AI ↗",
        href: "https://laxi-mind-ai-six.vercel.app/",
        external: true,
      },
    ],
  },
];

const SOCIALS = [
  {
    icon: faInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/sultan_codes?igsh=MTI2NXJ6bjQ4d2ZyMw==",
    color: "#e1306c",
  },
  {
    icon: faYoutube,
    label: "YouTube",
    href: "https://www.youtube.com/@sultancodees",
    color: "#ff0000",
  },
  {
    icon: faLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sultan-codes",
    color: "#0a66c2",
  },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Footer() {
  return (
    <footer className="footer">
      {/* Gradient divider */}
      <div className="footer-divider" aria-hidden="true" />

      <div className="footer-inner">
        {/* ── Brand column ── */}
        <div className="footer-brand">
          <a
            href="#"
            className="footer-logo"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("hero-section");
            }}
          >
            <span className="logo-highlight">SULTAN</span>_CODES
          </a>
          <p className="footer-tagline">
            Building fast, beautiful, and accessible web experiences — one
            component at a time.
          </p>

          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon"
                style={{ "--sc": s.color }}
                aria-label={s.label}
                whileHover={{ scale: 1.18, y: -3 }}
                whileTap={{ scale: 0.93 }}
              >
                <FontAwesomeIcon icon={s.icon} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* ── Link columns ── */}
        {NAV_COLS.map((col) => (
          <div key={col.heading} className="footer-col">
            <h4 className="footer-col-heading">{col.heading}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.id ? (
                    <a
                      href={`#${link.id}`}
                      className="footer-link"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.id);
                      }}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      className={`footer-link ${link.external ? "footer-link-ext" : ""}`}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ── Contact column ── */}
        <div className="footer-col">
          <h4 className="footer-col-heading">Contact</h4>
          <ul>
            <li>
              <a href="mailto:sultancodes12@gmail.com" className="footer-link">
                sultancodes12@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+917549095608" className="footer-link">
                +91 75490 95608
              </a>
            </li>
            <li>
              <span className="footer-link footer-link-plain">
                Delhi, India
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sultan Codes. All rights reserved.</p>
        <p className="footer-made">
          Made with <span className="heart">♥</span> in React
        </p>
      </div>
    </footer>
  );
}

export default Footer;
