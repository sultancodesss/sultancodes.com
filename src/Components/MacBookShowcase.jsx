import React, { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaCode,
  FaArrowRight,
  FaCalendarAlt,
  FaMousePointer,
  FaGlobe,
} from "react-icons/fa";
import "./MacBookShowcase.css";

function MacBookShowcase({ projects = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const isAnimatingRef = useRef(false);
  const lastScrollTimeRef = useRef(0);
  const pointerStartRef = useRef({ x: 0, y: 0, time: 0 });
  const isPointerDownRef = useRef(false);

  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const wrapperRef = useRef(null);
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const progressBarRef = useRef(null);
  const cursorLightRef = useRef(null);

  const currentProject = projects[currentIndex] || projects[0];
  const nextProjectItem =
    projects[(currentIndex + 1) % projects.length] || projects[0];

  // Helper to scroll page smoothly to the next section when user chooses
  const scrollToNextSection = useCallback(() => {
    const nextSection =
      document.getElementById("skills-section") ||
      document.querySelector(".skills-section") ||
      document.getElementById("experience-section") ||
      document.querySelector(".experience");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  }, []);

  // GSAP Transition Function
  const changeProject = useCallback(
    (nextIdx, dir = 1, axis = "vertical") => {
      if (isAnimatingRef.current || nextIdx === currentIndex) return;
      isAnimatingRef.current = true;
      setDirection(dir);

      const currentEl = contentRef.current;
      if (!currentEl) {
        setCurrentIndex(nextIdx);
        isAnimatingRef.current = false;
        return;
      }

      const isVert = axis === "vertical";
      const exitProps = isVert
        ? {
            opacity: 0,
            y: dir > 0 ? -55 : 55,
            scale: 0.94,
            filter: "blur(7px)",
            duration: 0.3,
            ease: "power2.in",
          }
        : {
            opacity: 0,
            x: dir > 0 ? -80 : 80,
            scale: 0.94,
            filter: "blur(7px)",
            duration: 0.3,
            ease: "power2.in",
          };

      // Outgoing GSAP Timeline
      const exitTl = gsap.timeline({
        onComplete: () => {
          setCurrentIndex(nextIdx);

          // Animate Incoming Project on next animation frame
          requestAnimationFrame(() => {
            const enterEl = contentRef.current;
            if (!enterEl) {
              isAnimatingRef.current = false;
              return;
            }

            const enterTl = gsap.timeline({
              onComplete: () => {
                isAnimatingRef.current = false;
              },
            });

            const enterInitial = isVert
              ? {
                  opacity: 0,
                  y: dir > 0 ? 60 : -60,
                  scale: 0.94,
                  filter: "blur(7px)",
                }
              : {
                  opacity: 0,
                  x: dir > 0 ? 80 : -80,
                  scale: 0.94,
                  filter: "blur(7px)",
                };

            // Incoming Project animation
            enterTl
              .fromTo(
                enterEl,
                enterInitial,
                {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  duration: 0.48,
                  ease: "power3.out",
                }
              )
              .fromTo(
                enterEl.querySelectorAll(".mac-anim-img"),
                { scale: 1.08, opacity: 0.7 },
                { scale: 1, opacity: 1, duration: 0.55, ease: "power2.out" },
                "-=0.36"
              )
              .fromTo(
                enterEl.querySelectorAll(".mac-anim-fade"),
                { y: 16, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.38,
                  stagger: 0.04,
                  ease: "power2.out",
                },
                "-=0.38"
              );
          });
        },
      });

      exitTl.to(currentEl, exitProps);
    },
    [currentIndex, projects.length]
  );

  // Navigate to Next Project (loops smoothly through all projects)
  const handleNext = useCallback(
    (axis = "vertical") => {
      const nextIdx = (currentIndex + 1) % projects.length;
      changeProject(nextIdx, 1, axis);
    },
    [currentIndex, projects.length, changeProject]
  );

  // Navigate to Previous Project
  const handlePrev = useCallback(
    (axis = "vertical") => {
      const prevIdx = (currentIndex - 1 + projects.length) % projects.length;
      changeProject(prevIdx, -1, axis);
    },
    [currentIndex, projects.length, changeProject]
  );

  // Navigate to Specific Project by Index
  const handleGoTo = useCallback(
    (idx) => {
      if (idx === currentIndex) return;
      changeProject(idx, idx > currentIndex ? 1 : -1, "horizontal");
    },
    [currentIndex, changeProject]
  );

  // ── Wheel Listener: Scroll through projects WITHOUT scrolling the page ──
  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const handleWheel = (e) => {
      // 1. ALWAYS prevent outer webpage from scrolling while cursor is over the showcase!
      e.preventDefault();
      e.stopPropagation();

      // 2. Ignore minimal trackpad jitter
      if (Math.abs(e.deltaY) < 12) return;

      // 3. Cooldown check so one deliberate scroll gesture advances one project cleanly
      const now = Date.now();
      if (now - lastScrollTimeRef.current < 500 || isAnimatingRef.current) {
        return;
      }
      lastScrollTimeRef.current = now;

      const idx = currentIndexRef.current;
      const total = projects.length;

      // 4. Scroll down -> Next Project; Scroll up -> Previous Project
      if (e.deltaY > 0) {
        const nextIdx = (idx + 1) % total;
        changeProject(nextIdx, 1, "vertical");
      } else {
        const prevIdx = (idx - 1 + total) % total;
        changeProject(prevIdx, -1, "vertical");
      }
    };

    wrapperEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => wrapperEl.removeEventListener("wheel", handleWheel);
  }, [projects.length, changeProject]);

  // ── Pointer Drag / Click handling on Screen ──
  const handlePointerDown = (e) => {
    if (e.target.closest("a, button, .no-click-advance")) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    isPointerDownRef.current = true;
  };

  const handlePointerUp = (e) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    if (e.target.closest("a, button, .no-click-advance")) return;

    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    const distY = Math.abs(dy);
    const distX = Math.abs(dx);

    // If dragged vertically (down or up) by > 28px
    if (distY > 28 && distY > distX) {
      if (dy < 0) {
        handleNext("vertical");
      } else {
        handlePrev("vertical");
      }
      return;
    }

    // If dragged horizontally by > 28px
    if (distX > 28) {
      if (dx < 0) {
        handleNext("horizontal");
      } else {
        handlePrev("horizontal");
      }
      return;
    }

    // If simple click on project screen -> Advance to next project
    if (distX < 12 && distY < 12) {
      handleNext("vertical");
    }
  };

  // ── Cursor 3D Parallax Tilt & Light Reflection ──
  const handleMouseMove = (e) => {
    const screenEl = viewportRef.current;
    if (!screenEl) return;

    const rect = screenEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x - rect.width / 2) / (rect.width / 2);
    const normY = (y - rect.height / 2) / (rect.height / 2);

    // Subtle 3D perspective tilt
    gsap.to(screenEl, {
      rotateY: normX * 3.5,
      rotateX: -normY * 3.5,
      duration: 0.35,
      ease: "power1.out",
      transformPerspective: 1200,
    });

    // Move cursor reflection spotlight
    if (cursorLightRef.current) {
      cursorLightRef.current.style.setProperty("--mouse-x", `${x}px`);
      cursorLightRef.current.style.setProperty("--mouse-y", `${y}px`);
      cursorLightRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    const screenEl = viewportRef.current;
    if (screenEl) {
      gsap.to(screenEl, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    }
    if (cursorLightRef.current) {
      cursorLightRef.current.style.opacity = "0";
    }
    isPointerDownRef.current = false;
  };

  // ── Keyboard Navigation (Arrow Keys) ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        handleNext(e.key === "ArrowDown" ? "vertical" : "horizontal");
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev(e.key === "ArrowUp" ? "vertical" : "horizontal");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // ── Progress Bar Animation ──
  useEffect(() => {
    if (progressBarRef.current) {
      const progressPercent = ((currentIndex + 1) / projects.length) * 100;
      gsap.to(progressBarRef.current, {
        width: `${progressPercent}%`,
        duration: 0.45,
        ease: "power2.out",
      });
    }
  }, [currentIndex, projects.length]);

  return (
    <div className="macbook-showcase-wrapper" ref={wrapperRef}>
      {/* ── Realistic MacBook Laptop Container ── */}
      <div className="macbook-container">
        {/* Outer Display Lid */}
        <div className="macbook-lid">
          <div className="macbook-bezel-reflection" />

          {/* Top Camera Notch & Sensor */}
          <div className="macbook-camera-area">
            <div className="macbook-camera-notch">
              <span className="camera-lens" />
              <span className="camera-indicator" />
            </div>
          </div>

          {/* MacBook Screen Viewport */}
          <div className="macbook-screen">
            {/* ── macOS Titlebar Chrome ── */}
            <div className="macbook-titlebar no-click-advance">
              {/* Traffic Light Buttons */}
              <div className="macbook-traffic-lights">
                <button
                  type="button"
                  className="traffic-btn traffic-red"
                  onClick={() => handlePrev("vertical")}
                  title="Previous Project (↑)"
                  aria-label="Previous Project"
                >
                  <span className="traffic-glyph minus">‹</span>
                </button>
                <button
                  type="button"
                  className="traffic-btn traffic-yellow"
                  onClick={() => handleGoTo(0)}
                  title="Reset to First Project"
                  aria-label="First Project"
                >
                  <span className="traffic-glyph minus">•</span>
                </button>
                <button
                  type="button"
                  className="traffic-btn traffic-green"
                  onClick={() => handleNext("vertical")}
                  title="Next Project (↓)"
                  aria-label="Next Project"
                >
                  <span className="traffic-glyph plus">›</span>
                </button>
              </div>

              {/* Titlebar URL / Domain Bar */}
              <div className="macbook-titlebar-center">
                <div className="macbook-url-bar">
                  <FaGlobe className="url-icon" />
                  <span className="url-protocol">https://</span>
                  <span className="url-domain">sultancodes.dev/projects/</span>
                  <span className="url-slug">{currentProject?.id}</span>
                </div>
              </div>

              {/* Titlebar Right: Project Counter & Nav Controls */}
              <div className="macbook-titlebar-actions">
                <span className="project-counter-pill">
                  {currentIndex + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  className="nav-btn prev-btn"
                  onClick={() => handlePrev("vertical")}
                  aria-label="Previous project"
                  title="Previous project (↑)"
                >
                  <FaChevronLeft />
                </button>
                <button
                  type="button"
                  className="nav-btn next-btn"
                  onClick={() => handleNext("vertical")}
                  aria-label="Next project"
                  title="Next project (↓)"
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>

            {/* ── Single Project Interactive Screen ── */}
            <div
              className="macbook-single-viewport"
              ref={viewportRef}
              onMouseDown={handlePointerDown}
              onMouseUp={handlePointerUp}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              role="region"
              aria-label="Project screen, scroll down or click to view next project"
            >
              {/* Dynamic Cursor Light Glow Reflection */}
              <div className="macbook-cursor-light" ref={cursorLightRef} />

              {/* Floating Animated Scroll/Cursor Guide Banner */}
              <div className="mac-scroll-hint-bar">
                <div className="mouse-scroll-indicator">
                  <span className="mouse-wheel-dot" />
                </div>
                <span className="scroll-hint-text">
                  Scroll with mouse or click to browse projects
                </span>
                <span className="scroll-lock-pill">
                  Page stays still
                </span>
                <FaChevronDown className="scroll-hint-arrow" />
              </div>

              {/* Animated Project Content (Controlled by GSAP) */}
              <div className="mac-project-spotlight" ref={contentRef}>
                <div className="mac-spotlight-layout">
                  {/* Left Column: Interactive Project Preview */}
                  <div className="mac-spotlight-visual mac-anim-fade">
                    <div className="mac-preview-frame">
                      <div className="mac-preview-glow" />
                      <img
                        src={currentProject?.image}
                        alt={currentProject?.title}
                        className="mac-project-img mac-anim-img"
                      />

                      {currentProject?.demo && (
                        <a
                          href={currentProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="preview-live-badge no-click-advance"
                          title="Open Live Website"
                        >
                          <span className="badge-pulse" /> Live System
                          <FaExternalLinkAlt className="badge-ext-icon" />
                        </a>
                      )}

                      {/* Screen Click Hint Overlay */}
                      <div className="screen-click-hint">
                        <span className="hint-pill">
                          <FaMousePointer className="hint-icon" /> Scroll or click for Next Project
                        </span>
                      </div>
                    </div>

                    {/* Direct Action CTAs */}
                    <div className="mac-spotlight-actions no-click-advance">
                      {currentProject?.demo && (
                        <a
                          href={currentProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mac-btn mac-btn-primary"
                        >
                          <FaExternalLinkAlt />
                          <span>Launch Live Demo</span>
                        </a>
                      )}
                      {currentProject?.github ? (
                        <a
                          href={currentProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mac-btn mac-btn-secondary"
                        >
                          <FaGithub />
                          <span>View Code</span>
                        </a>
                      ) : (
                        <span className="mac-badge-private">
                          <FaCode />
                          <span>Private Codebase</span>
                        </span>
                      )}

                      <button
                        type="button"
                        className="mac-btn mac-btn-next"
                        onClick={() => handleNext("vertical")}
                        title="Advance to next project"
                      >
                        <span>Next Project</span>
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Project Details */}
                  <div className="mac-spotlight-info">
                    {/* Header info */}
                    <div className="spotlight-header-row mac-anim-fade">
                      <span className="spotlight-category">
                        {currentProject?.category}
                      </span>
                      <span className="spotlight-dot">•</span>
                      <span className="spotlight-date">
                        <FaCalendarAlt /> {currentProject?.date}
                      </span>
                    </div>

                    <h2 className="spotlight-title mac-anim-fade">
                      {currentProject?.title}
                    </h2>

                    <p className="spotlight-desc mac-anim-fade">
                      {currentProject?.shortDesc}
                    </p>

                    {/* Challenge & Solution Cards */}
                    <div className="spotlight-blocks-grid mac-anim-fade">
                      <div className="spotlight-block challenge-block">
                        <h4 className="block-title">Challenge</h4>
                        <p className="block-desc">{currentProject?.problem}</p>
                      </div>

                      <div className="spotlight-block solution-block">
                        <h4 className="block-title">Solution</h4>
                        <p className="block-desc">{currentProject?.solution}</p>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="spotlight-tech-area mac-anim-fade">
                      <h4 className="section-label">Technologies</h4>
                      <div className="spotlight-tech-pills">
                        {currentProject?.tech?.map((t, idx) => (
                          <span
                            key={`${currentProject.id}-t-${idx}`}
                            className="tech-tag"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="spotlight-features-area mac-anim-fade">
                      <h4 className="section-label">Key Highlights</h4>
                      <ul className="spotlight-features-list">
                        {currentProject?.features?.slice(0, 3).map((feat, idx) => (
                          <li
                            key={`${currentProject.id}-feat-${idx}`}
                            className="feature-item"
                          >
                            <FaCheck className="feature-check-icon" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Bottom Dock / Screen Navigator Bar ── */}
              <div className="mac-screen-footer no-click-advance">
                <div className="footer-left">
                  <span
                    className="click-guide-pill"
                    onClick={() => handleNext("vertical")}
                    title="Click or scroll with mouse to view next project"
                  >
                    <FaMousePointer /> Scroll with mouse or click for next
                  </span>
                </div>

                {/* Project Indicator Dots */}
                <div className="footer-dots">
                  {projects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`project-dot ${idx === currentIndex ? "dot-active" : ""}`}
                      onClick={() => handleGoTo(idx)}
                      title={`Go to ${p.title}`}
                      aria-label={`Go to project ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Next Project Teaser Button */}
                <div className="footer-right">
                  <button
                    type="button"
                    className="next-teaser-btn"
                    onClick={() => handleNext("vertical")}
                    title={`Next: ${nextProjectItem?.title}`}
                  >
                    <span className="teaser-label">Next Project:</span>
                    <span className="teaser-title">
                      {nextProjectItem?.title}
                    </span>
                    <FaChevronRight className="teaser-arrow" />
                  </button>
                </div>
              </div>

              {/* Progress Bar line across the bottom of the screen */}
              <div className="mac-screen-progress-track">
                <div
                  className="mac-screen-progress-fill"
                  ref={progressBarRef}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── MacBook Aluminum Base & Bottom Chin ── */}
        <div className="macbook-base">
          <div className="macbook-thumb-notch" />
        </div>

        {/* Ambient Floor Reflection */}
        <div className="macbook-ambient-glow" />
      </div>

      {/* ── Dedicated Scroll Down to Skills & Experience Link ── */}
      <div className="macbook-page-nav-bar no-click-advance">
        <button
          type="button"
          className="macbook-page-nav-btn"
          onClick={scrollToNextSection}
          title="Scroll down to Skills & Technologies"
        >
          <span>Continue to Skills &amp; Technologies</span>
          <FaChevronDown className="bounce-arrow-mini" />
        </button>
      </div>
    </div>
  );
}

export default MacBookShowcase;
