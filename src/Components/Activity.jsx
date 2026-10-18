import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaProjectDiagram,
  FaClock,
  FaFire,
  FaReact,
  FaJs,
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaPython,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import "./Activity.css";

/* ── Heatmap data ── */
function generateHeatmap() {
  const weeks = 22;
  return Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5)),
  );
}

/* ── Data ── */
const projects = [
  {
    title: "Portfolio Website",
    tech: "React + Three.js",
    date: "May 2026",
    desc: "Personal portfolio with 3D WebGL animations, glassmorphism UI, and fully responsive design.",
    color: "#8a2be2",
    link: null,
  },
  {
    title: "E-Commerce Dashboard",
    tech: "Next.js + Tailwind",
    date: "Apr 2026",
    desc: "Full-stack dashboard with real-time analytics, chart visualisations, and modern UI system.",
    color: "#ff1493",
    link: null,
  },
  {
    title: "Chat Application",
    tech: "React + Socket.io",
    date: "Mar 2026",
    desc: "Real-time messaging app with typing indicators, file sharing, and emoji reactions.",
    color: "#00bfff",
    link: null,
  },
  {
    title: "Weather App",
    tech: "JavaScript + API",
    date: "Feb 2026",
    desc: "Beautiful weather app with animated forecasts, location detection, and 7-day outlook.",
    color: "#ffd700",
    link: null,
  },
  {
    title: "LaxiMind-AI",
    tech: "JS + Express + ML",
    date: "Jun 2026",
    desc: "LaxiMind AI transforms legal audio into accurate transcripts, translations, and smart summaries in minutes.",
    color: "#ff6b35",
    link: "https://laxi-mind-ai-six.vercel.app/",
  },
];

const skills = [
  { name: "React", icon: <FaReact />, level: 90, color: "#61dafb" },
  { name: "JavaScript", icon: <FaJs />, level: 95, color: "#f7df1e" },
  { name: "CSS3", icon: <FaCss3Alt />, level: 88, color: "#264de4" },
  { name: "HTML5", icon: <FaHtml5 />, level: 95, color: "#e34c26" },
  { name: "Node.js", icon: <FaNodeJs />, level: 90, color: "#68a063" },
  { name: "Express", icon: <SiExpress />, level: 95, color: "#ffffff" },
  { name: "Git", icon: <FaGitAlt />, level: 80, color: "#f05032" },
  { name: "Figma", icon: <FaFigma />, level: 95, color: "#a259ff" },
  { name: "Python", icon: <FaPython />, level: 94, color: "#3776ab" },
];

const stats = [
  {
    icon: <FaCode />,
    value: "2400+",
    label: "Lines of Code",
    color: "#8a2be2",
  },
  {
    icon: <FaProjectDiagram />,
    value: "10+",
    label: "Projects Done",
    color: "#ff1493",
  },
  { icon: <FaClock />, value: "500+", label: "Hours Coded", color: "#00bfff" },
  { icon: <FaFire />, value: "30", label: "Day Streak", color: "#ffd700" },
];

const DAY_LABELS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
const INTENSITY_COLS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

/* ── Animated counter ── */
function Counter({ target, inView }) {
  const [count, setCount] = useState(0);
  const num = parseInt(target.replace(/\D/g, ""), 10);
  const suffix = target.replace(/[\d,]/g, "");

  useEffect(() => {
    if (!inView || isNaN(num)) return;
    let current = 0;
    const step = Math.max(1, Math.floor(num / 60));
    const id = setInterval(() => {
      current = Math.min(current + step, num);
      setCount(current);
      if (current >= num) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [inView, num]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ── Heatmap cell ── */
function HeatCell({ intensity }) {
  return (
    <div
      className="heat-cell"
      style={{ backgroundColor: INTENSITY_COLS[intensity] }}
      title={`${intensity * 2} contributions`}
    />
  );
}

/* ── Main component ── */
function Activity() {
  const heatmap = useMemo(generateHeatmap, []);
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 },
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const fade = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="activity-page"
      id="activity-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
    >
      {/* ── Header ── */}
      <motion.div className="activity-header" variants={fade}>
        <span className="activity-eyebrow">My Journey</span>
        <h1>
          Coding <span className="gradient-text">Activity</span>
        </h1>
        <p>Track my coding journey, projects, and skill growth</p>
      </motion.div>

      {/* ── Stats ── */}
      <motion.div className="stats-grid" variants={fade} ref={statsRef}>
        {stats.map((s, i) => (
          <motion.div
            className="stat-card"
            key={i}
            style={{ "--accent": s.color }}
            whileHover={{ scale: 1.05, y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="stat-icon-wrap">
              <span className="stat-icon">{s.icon}</span>
              <div className="stat-icon-glow" />
            </div>
            <h2>
              <Counter target={s.value} inView={statsVisible} />
            </h2>
            <p>{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Heatmap ── */}
      <motion.div className="heatmap-section" variants={fade}>
        <h2>
          Contribution <span className="gradient-text">Activity</span>
        </h2>
        <div className="heatmap-card">
          <div className="heatmap-wrapper">
            <div className="heatmap-labels">
              {DAY_LABELS.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="heatmap-grid">
              {heatmap.map((week, wi) => (
                <div className="heatmap-col" key={wi}>
                  {week.map((val, di) => (
                    <HeatCell key={di} intensity={val} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="heatmap-legend">
            <span>Less</span>
            {INTENSITY_COLS.map((c, i) => (
              <div
                key={i}
                className="legend-cell"
                style={{ backgroundColor: c }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </motion.div>

      {/* ── Skills ── */}
      <motion.div className="skills-section" variants={fade}>
        <h2>
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              className="skill-card"
              key={i}
              whileHover={{ scale: 1.03, y: -3 }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <div className="skill-header">
                <span className="skill-icon" style={{ color: skill.color }}>
                  {skill.icon}
                </span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent" style={{ color: skill.color }}>
                  {skill.level}%
                </span>
              </div>
              <div className="skill-bar-bg">
                <motion.div
                  className="skill-bar-fill"
                  style={{
                    background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
                  }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.3,
                    delay: i * 0.07,
                    ease: "easeOut",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Timeline ── */}
      <motion.div className="timeline-section" variants={fade}>
        <h2>
          Recent <span className="gradient-text">Projects</span>
        </h2>
        <div className="timeline">
          {projects.map((proj, i) => (
            <motion.div
              className="timeline-item"
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -55 : 55 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.13 }}
            >
              <div
                className="timeline-dot"
                style={{ backgroundColor: proj.color }}
              >
                <div
                  className="timeline-dot-ring"
                  style={{ borderColor: proj.color }}
                />
              </div>

              <motion.div
                className="timeline-card"
                style={{ "--card-accent": proj.color }}
                whileHover={{ scale: 1.025, y: -4 }}
                transition={{ type: "spring", stiffness: 280 }}
              >
                <div className="timeline-top">
                  <span className="timeline-date">{proj.date}</span>
                  <span className="timeline-tech">{proj.tech}</span>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>

                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="timeline-link"
                    style={{ "--link-color": proj.color }}
                  >
                    <FaExternalLinkAlt />
                    View Live Project
                  </a>
                )}
              </motion.div>
            </motion.div>
          ))}

          {/* Vertical line */}
          <div className="timeline-line" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Activity;
