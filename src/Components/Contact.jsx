import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faYoutube,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import "./Contact.css";

const CONTACT_INFO = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "sultancodes12@gmail.com",
    href: "mailto:sultancodes12@gmail.com",
    color: "#8a2be2",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+91 7549095608",
    href: "tel:+917549095608",
    color: "#ff1493",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Delhi, India",
    href: null,
    color: "#00bfff",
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

const INIT = { name: "", email: "", subject: "", message: "" };

function Contact() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null); // "success" | "error" | null
  const [sending, setSending] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((f) => ({ ...f, [id]: value }));
    if (errors[id])
      setErrors((er) => {
        const n = { ...er };
        delete n[id];
        return n;
      });
  };

  const showToast = (type) => {
    setToast(type);
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setSending(true);
    try {
      // Simulate network delay — replace with real fetch / EmailJS call
      await new Promise((res) => setTimeout(res, 1200));
      setForm(INIT);
      showToast("success");
    } catch {
      showToast("error");
    } finally {
      setSending(false);
    }
  };

  const fade = {
    hidden: { opacity: 0, y: 24 },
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

  return (
    <section className="contact" id="contact-section">
      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className={`contact-toast toast-${toast}`}
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            {toast === "success" ? (
              <>
                <FaCheckCircle /> Message sent! I'll get back to you soon.
              </>
            ) : (
              <>
                <FaTimesCircle /> Something went wrong. Please try again.
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Heading ── */}
      <motion.div
        className="contact-heading"
        variants={fade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="contact-eyebrow">Get in touch</span>
        <h1>
          Let's Work <span className="gradient-text">Together</span>
        </h1>
        <p>
          I design products that are more than pretty — I make them shippable
          and usable.
        </p>
      </motion.div>

      <div className="contact-layout">
        {/* ── Left column ── */}
        <motion.div
          className="contact-left"
          variants={slideL}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Info cards */}
          <div className="contact-info-cards">
            {CONTACT_INFO.map((item) => (
              <div
                key={item.label}
                className="contact-info-card"
                style={{ "--ci-color": item.color }}
              >
                <div className="ci-icon-wrap">
                  <span className="ci-icon">{item.icon}</span>
                </div>
                <div className="ci-text">
                  <span className="ci-label">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="ci-value">
                      {item.value}
                    </a>
                  ) : (
                    <span className="ci-value">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social pills */}
          <div className="contact-socials">
            <p className="socials-label">Find me on</p>
            <div className="socials-row">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  style={{ "--s-color": s.color }}
                >
                  <FontAwesomeIcon icon={s.icon} />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Right column: form ── */}
        <motion.div
          className="contact-form-wrap"
          variants={slideR}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Sultan"
                  value={form.name}
                  onChange={handleChange}
                  className={errors.name ? "field-error" : ""}
                  autoComplete="name"
                />
                {errors.name && (
                  <span className="field-err-msg">{errors.name}</span>
                )}
              </div>
              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? "field-error" : ""}
                  autoComplete="email"
                />
                {errors.email && (
                  <span className="field-err-msg">{errors.email}</span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                placeholder="Project enquiry"
                value={form.subject}
                onChange={handleChange}
                className={errors.subject ? "field-error" : ""}
              />
              {errors.subject && (
                <span className="field-err-msg">{errors.subject}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
                className={errors.message ? "field-error" : ""}
              />
              {errors.message && (
                <span className="field-err-msg">{errors.message}</span>
              )}
            </div>

            <motion.button
              type="submit"
              className="btn-primary contact-submit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              disabled={sending}
            >
              {sending ? (
                <>
                  <span className="btn-spinner" /> Sending…
                </>
              ) : (
                <>Send Message 🚀</>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
