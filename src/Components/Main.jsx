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

const skills = ["React", "JavaScript", "Node.js", "CSS3", "Figma", "Three.js"];

function Main() {
  const typingRef = useTyping(
    ["Web Developer", "UI Designer", "React Expert", "Creative Coder"],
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
            I break down complex user-experience problems to create
            integrity-focused solutions that connect billions of people.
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
            <motion.a
              href="/sultan-cv.pdf"
              download
              className="btn-primary hero-btn"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Download CV</span>
              <span className="btn-icon">⬇</span>
            </motion.a>
            <motion.button
              className="btn-outline hero-btn"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                document
                  .getElementById("activity-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>View My Work</span>
              <span className="btn-icon">→</span>
            </motion.button>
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
              <strong>React</strong>
              <p>Expert</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
      >
        {[
          { value: "3+", label: "Months Experience" },
          { value: "10+", label: "Projects Completed" },
          { value: "500+", label: "Hours Coded" },
          { value: "1.2k", label: "Happy Clients" },
        ].map((s, i, arr) => (
          <React.Fragment key={s.label}>
            <div className="stat-item">
              <h3 className="gradient-text">{s.value}</h3>
              <p>{s.label}</p>
            </div>
            {i < arr.length - 1 && <div className="stat-divider" />}
          </React.Fragment>
        ))}
      </motion.div>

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
