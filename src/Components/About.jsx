import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa";
import { featuredSkills } from "../data/skills";
import "./About.css";

const fade = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const slideL = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.15 } },
};

const slideR = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.25 } },
};

function About() {
  return (
    <section className="about" id="about-section">
      <div className="about-container">
        {/* ── Header ── */}
        <motion.div
          className="about-header"
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="about-eyebrow">Get to know me</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="about-content">
          {/* ── Left: Story ── */}
          <motion.div
            className="about-story"
            variants={slideL}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="story-text">
              <p>
                I'm a software developer with a passion for building web
                applications and exploring AI-powered solutions. My journey in
                tech is driven by curiosity and a desire to solve real problems
                through code.
              </p>
              <p>
                I enjoy working across the full stack, from crafting intuitive
                user interfaces with React to building robust backends with
                Node.js and Rust. I'm particularly interested in AI/ML
                integration and how intelligent systems can enhance user
                experiences.
              </p>
              <p>
                Whether I'm collaborating with a team or working on personal
                projects, I focus on writing clean, maintainable code that
                delivers value. I believe in continuous learning and staying
                current with emerging technologies.
              </p>
              <p>
                Currently, I'm seeking software engineering internships where I
                can contribute to meaningful projects, learn from experienced
                developers, and grow my skills in a professional environment.
              </p>
            </div>

            {/* ── Quick links ── */}
            <div className="about-actions">
              <motion.a
                href="/sultan-cv.pdf"
                download
                className="btn-primary about-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <FaFileDownload />
                Download Resume
              </motion.a>

              <div className="about-social-links">
                <a
                  href="https://github.com/sultancodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub Profile"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/sultan-codes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Tech stack highlight ── */}
          <motion.div
            className="about-tech"
            variants={slideR}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="tech-card">
              <h3>Technologies I Work With</h3>
              <div className="tech-grid">
                {featuredSkills.map((skill, i) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="tech-badge"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      whileHover={{ scale: 1.08, y: -3 }}
                    >
                      <IconComponent style={{ color: skill.color }} />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="tech-note">
                <p>
                  I'm constantly exploring new technologies and improving my
                  craft. My focus areas include full-stack web development,
                  AI/ML integration, and building performant, user-friendly
                  applications.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
