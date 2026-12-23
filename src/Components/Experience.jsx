import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import "./Experience.css";

// ── Experience data structure ──
// TODO: Populate with real internship/employment data - never use fake entries
// Each experience should have:
// {
//   id: unique identifier
//   company: "Company Name",
//   role: "Software Engineering Intern",
//   type: "Internship" | "Full-time" | "Project",
//   startDate: "Jan 2024",
//   endDate: "May 2024",
//   current: false, // true if currently working
//   responsibilities: ["Description of main tasks", "Another responsibility"],
//   technologies: ["React", "Node.js", "PostgreSQL"],
//   contributions: ["Key achievement 1", "Key achievement 2"],
//   certificateUrl: null, // or URL to certificate
// }
const experiences = [];

const fade = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function Experience() {
  return (
    <section className="experience-section" id="experience-section">
      <div className="experience-container">
        {/* ── Header ── */}
        <motion.div
          className="experience-header"
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="experience-eyebrow">My Journey</span>
          <h2>
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p>Internships, projects, and learning milestones</p>
        </motion.div>

        {/* ── Timeline or Empty state ── */}
        {experiences.length > 0 ? (
          <div className="experience-timeline">
            <div className="timeline-line" />

            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                className="timeline-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="timeline-dot" />

                <motion.div
                  className="experience-card"
                  whileHover={{
                    borderColor: "rgba(138,43,226,0.4)",
                    boxShadow: "0 12px 36px rgba(0,0,0,0.32)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Header with date badge */}
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-title">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                      <span className="exp-type-badge">{exp.type}</span>
                    </div>
                    <div className="exp-date-badge-wrapper">
                      <span
                        className={`exp-date-badge ${exp.current ? "exp-current-badge" : ""}`}
                      >
                        {exp.current && <span className="pulse-dot" />}
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <ul className="exp-responsibilities">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx}>
                          <FaCheckCircle style={{ color: "#8a2be2" }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technologies */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="exp-technologies">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="exp-tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Contributions */}
                  {exp.contributions && exp.contributions.length > 0 && (
                    <ul className="exp-contributions">
                      {exp.contributions.map((item, idx) => (
                        <li key={idx}>
                          <FaCheckCircle style={{ color: "#8a2be2" }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Certificate link */}
                  {exp.certificateUrl && (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-certificate-link"
                    >
                      <FaExternalLinkAlt />
                      View Certificate
                    </a>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            className="experience-empty-state"
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <FaBriefcase
              style={{
                fontSize: "2.5rem",
                opacity: 0.3,
                marginBottom: "14px",
              }}
            />
            <p>Experience timeline coming soon</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Experience;
