import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaFolder,
  FaCode,
  FaReact,
  FaJs,
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaPython,
  FaRust,
} from "react-icons/fa";
import {
  SiExpress,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiPostgresql,
  SiMongodb,
  SiSocketdotio,
} from "react-icons/si";
import projects from "../data/projects";
import { skillCategories } from "../data/skills";
import MacBookShowcase from "./MacBookShowcase";
import "./Projects.css";

// Icon map for dynamic rendering
const iconMap = {
  FaReact: <FaReact />,
  FaJs: <FaJs />,
  FaCss3Alt: <FaCss3Alt />,
  FaHtml5: <FaHtml5 />,
  FaNodeJs: <FaNodeJs />,
  FaGitAlt: <FaGitAlt />,
  FaFigma: <FaFigma />,
  FaPython: <FaPython />,
  FaRust: <FaRust />,
  SiExpress: <SiExpress />,
  SiTypescript: <SiTypescript />,
  SiTailwindcss: <SiTailwindcss />,
  SiNextdotjs: <SiNextdotjs />,
  SiPostgresql: <SiPostgresql />,
  SiMongodb: <SiMongodb />,
  SiSocketdotio: <SiSocketdotio />,
};

const CATEGORIES = ["All Projects", "Full-Stack", "AI/ML", "Frontend"];

const fade = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="projects-page" id="projects-section">
      {/* ── Header ── */}
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="projects-eyebrow">Portfolio</span>
        <h1>
          Featured <span className="gradient-text">Projects</span>
        </h1>
        <p>Building solutions that solve real problems</p>
      </motion.div>

      {/* ── MacBook Interactive Showcase ── */}
      <MacBookShowcase projects={projects} />

      {/* ── Skills section ── */}
      <motion.div
        className="skills-section"
        id="skills-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="skills-header">
          <h2>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p>Technologies and tools I work with</p>
        </div>

        <div className="skills-categories">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.category}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            >
              <h3 className="category-title">{category.category}</h3>
              <div className="category-skills">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={`${category.category}-${skill.name}`}
                    className="skill-badge"
                    style={{ "--skill-color": skill.color }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.1 + idx * 0.05 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                  >
                    <span className="skill-icon">{iconMap[skill.icon]}</span>
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Projects;
