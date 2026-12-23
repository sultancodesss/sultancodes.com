import React, { useState } from "react";
import { motion } from "framer-motion";
import projects from "../data/projects.js";
import skills from "../data/skills.js";
import MacBookShowcase from "./MacBookShowcase.jsx";
import "./Activity.css";

/* ── Category metadata: icons, gradients, emoji ── */
const CATEGORIES = [
  {
    key: "programmingLanguages",
    label: "Programming Languages",
    emoji: "⌨️",
    gradient: "from-yellow to-orange",
    accent: "#f7df1e",
    bg: "rgba(247, 223, 30, 0.08)",
    border: "rgba(247, 223, 30, 0.22)",
  },
  {
    key: "frontend",
    label: "Frontend Development",
    emoji: "🎨",
    gradient: "from-cyan to-blue",
    accent: "#61dafb",
    bg: "rgba(97, 218, 251, 0.08)",
    border: "rgba(97, 218, 251, 0.22)",
  },
  {
    key: "backend",
    label: "Backend Development",
    emoji: "⚙️",
    gradient: "from-green to-emerald",
    accent: "#68a063",
    bg: "rgba(104, 160, 99, 0.08)",
    border: "rgba(104, 160, 99, 0.22)",
  },
  {
    key: "databases",
    label: "Databases",
    emoji: "🗄️",
    gradient: "from-blue to-indigo",
    accent: "#4169e1",
    bg: "rgba(65, 105, 225, 0.08)",
    border: "rgba(65, 105, 225, 0.22)",
  },
  {
    key: "aiMl",
    label: "AI / ML & Data Science",
    emoji: "🤖",
    gradient: "from-pink to-purple",
    accent: "#ff6b6b",
    bg: "rgba(255, 107, 107, 0.08)",
    border: "rgba(255, 107, 107, 0.22)",
  },
  {
    key: "tools",
    label: "Developer Tools",
    emoji: "🛠️",
    gradient: "from-orange to-red",
    accent: "#f05032",
    bg: "rgba(240, 80, 50, 0.08)",
    border: "rgba(240, 80, 50, 0.22)",
  },
  {
    key: "design",
    label: "Design & Collaboration",
    emoji: "✏️",
    gradient: "from-violet to-purple",
    accent: "#a259ff",
    bg: "rgba(162, 89, 255, 0.08)",
    border: "rgba(162, 89, 255, 0.22)",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headerFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const skillPillVariants = {
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  visible: (i) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.38, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ── Projects & Skills Section ── */
function Activity() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="activity-page" id="projects-section">

      {/* ── Section Header ── */}
      <motion.div
        className="activity-header"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={headerFade}
      >
        <span className="activity-eyebrow">Portfolio Showcase</span>
        <h1>
          Featured <span className="gradient-text">Projects</span>
        </h1>
        <p>
          Interactive MacBook-style showcase of full-stack platforms, AI/ML tools,
          and modern web engineering
        </p>
      </motion.div>

      {/* ── MacBook-Style Interactive Project Showcase ── */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <MacBookShowcase projects={projects} />
      </motion.div>

      {/* ════════════════════════════════════════
          SKILLS & TECHNOLOGIES SECTION
      ════════════════════════════════════════ */}
      <section className="skills-section" id="skills-section">

        {/* Skills Header */}
        <motion.div
          className="skills-section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerFade}
        >
          <span className="skills-eyebrow">What I Work With</span>
          <h2>
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="skills-subtext">
            A curated toolkit of modern technologies I use to build performant, scalable, and beautiful products
          </p>
        </motion.div>

        {/* Skills Category Cards Grid */}
        <motion.div
          className="skills-categories-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={containerVariants}
        >
          {CATEGORIES.map((cat) => {
            const skillList = skills[cat.key] || [];
            return (
              <motion.div
                key={cat.key}
                className="skill-category-card"
                style={{
                  "--cat-accent": cat.accent,
                  "--cat-bg": cat.bg,
                  "--cat-border": cat.border,
                }}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                {/* Card Header */}
                <div className="skill-card-header">
                  <div className="skill-card-emoji-wrap">
                    <span className="skill-card-emoji">{cat.emoji}</span>
                    <div className="emoji-glow" />
                  </div>
                  <div className="skill-card-title-block">
                    <h3 className="skill-card-title">{cat.label}</h3>
                    <span className="skill-card-count">{skillList.length} skill{skillList.length !== 1 ? "s" : ""}</span>
                  </div>
                </div>

                {/* Decorative accent line */}
                <div className="skill-card-accent-line" />

                {/* Skill Pills */}
                <div className="skill-pills-grid">
                  {skillList.map((skill, i) => {
                    const Icon = skill.icon;
                    const isHovered = hoveredSkill === `${cat.key}-${skill.name}`;
                    return (
                      <motion.div
                        key={skill.name}
                        className="skill-pill"
                        style={{ "--pill-color": skill.color }}
                        custom={i}
                        variants={skillPillVariants}
                        whileHover={{
                          scale: 1.08,
                          y: -3,
                          transition: { duration: 0.18 },
                        }}
                        onHoverStart={() => setHoveredSkill(`${cat.key}-${skill.name}`)}
                        onHoverEnd={() => setHoveredSkill(null)}
                      >
                        <span className="skill-pill-icon-wrap">
                          <Icon className="skill-pill-icon" style={{ color: skill.color }} />
                          {isHovered && <span className="skill-pill-icon-glow" style={{ background: skill.color }} />}
                        </span>
                        <span className="skill-pill-name">{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Stats Row */}
        <motion.div
          className="skills-stats-row"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: "28+", label: "Technologies" },
            { number: "7", label: "Skill Categories" },
            { number: "3+", label: "Years Experience" },
            { number: "100%", label: "Passion" },
          ].map((stat) => (
            <div key={stat.label} className="skill-stat-item">
              <span className="skill-stat-number">{stat.number}</span>
              <span className="skill-stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}

export default Activity;
