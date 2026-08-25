import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaVideo,
  FaPaintBrush,
  FaGlobe,
  FaMobileAlt,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import "./Service.css";

const services = [
  {
    id: "video",
    title: "Video Editing",
    icon: <FaVideo />,
    color: "#ff1493",
    tagline: "Cinematic storytelling",
    desc: "Professional video editing that brings your vision to life — from YouTube content and brand reels to short films. I handle cuts, colour grading, motion graphics, and sound design.",
    features: [
      "Color grading & correction",
      "Motion graphics & titles",
      "Sound design & mixing",
      "YouTube / Reels optimised",
    ],
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    icon: <FaPaintBrush />,
    color: "#8a2be2",
    tagline: "User-centred interfaces",
    desc: "User-centred design solutions that combine aesthetics with functionality. I craft intuitive interfaces that are both beautiful and easy to navigate — from wireframes to pixel-perfect prototypes.",
    features: [
      "Wireframes & prototypes",
      "Design systems & components",
      "Accessibility-first approach",
      "Figma deliverables",
    ],
  },
  {
    id: "web",
    title: "Web Development",
    icon: <FaGlobe />,
    color: "#00bfff",
    tagline: "Fast, modern websites",
    desc: "Full-stack web development with React and Node.js. I build performant, responsive, and SEO-friendly websites and web apps — from landing pages to complex dashboards.",
    features: [
      "React / Next.js front-end",
      "Node.js / Express APIs",
      "Responsive & mobile-first",
      "SEO & performance tuned",
    ],
  },
  {
    id: "app",
    title: "App Design",
    icon: <FaMobileAlt />,
    color: "#ffd700",
    tagline: "Mobile-first experiences",
    desc: "Sleek mobile app designs built around real user journeys. I deliver polished iOS and Android UI designs with interactive prototypes that developers love to implement.",
    features: [
      "iOS & Android UI design",
      "Interactive Figma prototypes",
      "Micro-interaction details",
      "Handoff-ready spec sheets",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
  }),
};

const Service = () => {
  const [active, setActive] = useState("uiux");

  return (
    <section className="service-section" id="service-section">
      {/* ── Section header ── */}
      <motion.div
        className="service-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="service-eyebrow">What I offer</span>
        <h2 className="section-title">
          My Quality <span className="gradient-text">Services</span>
        </h2>
        <p className="section-subtitle">
          We put your ideas into the form of a unique digital product that
          inspires you and your customers.
        </p>
      </motion.div>

      {/* ── Cards grid ── */}
      <div className="service-grid">
        {services.map((svc, i) => {
          const isActive = active === svc.id;
          return (
            <motion.div
              key={svc.id}
              className={`svc-card ${isActive ? "svc-card-active" : ""}`}
              style={{ "--svc-color": svc.color }}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, rotateX: 3 }}
              onClick={() => setActive(isActive ? null : svc.id)}
            >
              {/* Icon bubble */}
              <div className="svc-icon-wrap">
                <span className="svc-icon">{svc.icon}</span>
                <div className="svc-icon-glow" />
              </div>

              {/* Header row */}
              <div className="svc-title-row">
                <div>
                  <h3 className="svc-title">{svc.title}</h3>
                  <p className="svc-tagline">{svc.tagline}</p>
                </div>
                <motion.span
                  className="svc-arrow"
                  animate={{ rotate: isActive ? 90 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <FaArrowRight />
                </motion.span>
              </div>

              {/* Expandable body */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    className="svc-body"
                    key="body"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <p className="svc-desc">{svc.desc}</p>
                    <ul className="svc-features">
                      {svc.features.map((f) => (
                        <li key={f}>
                          <FaCheck className="svc-check" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Service;
