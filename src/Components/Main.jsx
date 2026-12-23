import React, { useEffect, useRef } from "react";
import sultan from "../assets/sultan.png";
import { motion } from "framer-motion";
import Scene3D from "./Scene3D";
import "./Main.css";

/* ── Typing animation hook ── */
function useTyping(words, speed = 90, pause = 2000) {
  const ref = useRef(null);
  useEffect(() => {
    let wordIdx = 0,
      charIdx = 0,
      deleting = false;
    let timer;
    function tick() {
      const word = words[wordIdx];
      if (!ref.current) return;
      if (deleting) {
        charIdx--;
        ref.current.textContent = word.substring(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          timer = setTimeout(tick, 400);
          return;
        }
      } else {
        charIdx++;
        ref.current.textContent = word.substring(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          timer = setTimeout(tick, pause);
          return;
        }
      }
      timer = setTimeout(tick, deleting ? speed / 2 : speed);
    }
    tick();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

const chipVariants = {
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 1 + i * 0.1, duration: 0.4, ease: "easeOut" },
  }),
};

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "TypeScript",
  "Python",
  "Rust",
];

function Main() {
  const typingRef = useTyping(
    [
      "Full-Stack Developer",
      "AI Enthusiast",
      "React Developer",
      "Problem Solver",
    ],
    80,
    2000,
  );

  return (
    <section className="hero" id="hero-section">
      {/* 3D Background */}
      <Scene3D />

      {/* Noise texture overlay */}
      <div className="hero-noise" aria-hidden="true" />

      {/* Content */}
      <div className="hero-content">
        {/* ── Left text block ── */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Available badge */}
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <span className="badge-dot" />
            Available for freelance work
          </motion.div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-name">
            SULTAN<span className="hero-accent">_CODES</span>
          </h1>

          <div className="hero-role">
            <span ref={typingRef} className="typing-text" />
            <span className="cursor" aria-hidden="true">
              |
            </span>
          </div>

          <p className="hero-desc">
            Building web applications and exploring AI-powered solutions.
            Passionate about creating efficient, user-friendly software that
            solves real problems.
          </p>

          {/* Skill chips */}
          <div className="hero-chips">
            {skills.map((s, i) => (
              <motion.span
                key={s}
                className="skill-chip"
                custom={i}
                variants={chipVariants}
                initial="hidden"
                animate="visible"
              >
                {s}
              </motion.span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <motion.button
              className="btn-primary hero-btn"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                document
                  .getElementById("projects-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Explore My Projects</span>
              <span className="btn-icon">→</span>
            </motion.button>
            <motion.a
              href="/sultan-cv.pdf"
              download
              className="btn-outline hero-btn"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Download Resume</span>
              <span className="btn-icon">⬇</span>
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="hero-social">
            <a
              href="https://github.com/sultancodes"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/sultan-codes"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="mailto:sultancodes12@gmail.com"
              className="hero-social-link"
              aria-label="Email"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* ── Right image block ── */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.75, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
        >
          {/* Decorative rings */}
          <div className="hero-ring hero-ring-1" aria-hidden="true" />
          <div className="hero-ring hero-ring-2" aria-hidden="true" />

          <div className="hero-image-glow" aria-hidden="true" />

          <img
            src={sultan}
            alt="Sultan — Web Developer & UI Designer"
            className="hero-image"
          />

          {/* Floating card — experience */}
          <motion.div
            className="hero-float-card hero-float-card-left"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="float-card-icon">🏆</span>
            <div>
              <strong>10+</strong>
              <p>Projects Done</p>
            </div>
          </motion.div>

          {/* Floating card — stack */}
          <motion.div
            className="hero-float-card hero-float-card-right"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <span className="float-card-icon">⚡</span>
            <div>
              <strong>Full-Stack</strong>
              <p>Developer</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll down</span>
      </motion.div>
    </section>
  );
}

export default Main;
