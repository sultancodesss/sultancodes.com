import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCheck } from "react-icons/fa";
import projects from "../data/projects.js";
import skills from "../data/skills.js";
import "./Activity.css";

/* ── Main component ── */
function Activity() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Full-Stack", "AI/ML", "Frontend"];

  // Filter projects based on active category
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
      id="projects-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
    >
      {/* ── Header ── */}
      <motion.div className="activity-header" variants={fade}>
        <span className="activity-eyebrow">My Work</span>
        <h1>
          Featured <span className="gradient-text">Projects</span>
        </h1>
        <p>
          Real-world applications and experiments in full-stack development,
          AI/ML, and modern web technologies
        </p>
      </motion.div>

      {/* ── Project Filters ── */}
      <motion.div className="project-filters" variants={fade}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "filter-btn-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* ── Projects Grid ── */}
      <motion.div className="projects-grid" variants={fade}>
        {filteredProjects.map((project, i) => (
          <motion.div
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            {/* Project Image */}
            <div className="project-card-image-wrap">
              <img
                src={project.image}
                alt={project.title}
                className="project-card-image"
                loading="lazy"
              />
            </div>

            {/* Project Content */}
            <div className="project-card-content">
              <div className="project-card-header">
                <span className="project-category-badge">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-card-desc">{project.shortDesc}</p>

              {/* Tech Stack - First 5 technologies */}
              <div className="project-tech-stack">
                {project.tech.slice(0, 5).map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="tech-badge">
                    +{project.tech.length - 5} more
                  </span>
                )}
              </div>

              {/* Features - First 3 */}
              <ul className="project-features-list">
                {project.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx}>
                    <FaCheck className="feature-check" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="project-card-actions">
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub />
                    View on GitHub
                  </motion.a>
                )}
                {project.demo && (
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaExternalLinkAlt />
                    View Live Demo
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Skills Section ── */}
      <motion.div className="skills-section" variants={fade}>
        <h2>
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>

        {/* Programming Languages */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Programming Languages</h3>
          <div className="skills-grid">
            {skills.programmingLanguages.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Frontend Development */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Frontend Development</h3>
          <div className="skills-grid">
            {skills.frontend.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Backend Development */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Backend Development</h3>
          <div className="skills-grid">
            {skills.backend.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Databases */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Databases</h3>
          <div className="skills-grid">
            {skills.databases.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* AI/ML */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">AI / ML & Data Science</h3>
          <div className="skills-grid">
            {skills.aiMl.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Developer Tools */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Developer Tools</h3>
          <div className="skills-grid">
            {skills.tools.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Design & Collaboration */}
        <div className="skill-category-group">
          <h3 className="skill-category-title">Design & Collaboration</h3>
          <div className="skills-grid">
            {skills.design.map((skill, i) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-badge"
                  whileHover={{ scale: 1.05, y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <IconComponent style={{ color: skill.color }} />
                  <span>{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Activity;
