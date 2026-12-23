/**
 * Centralized projects data
 * Single source of truth for all portfolio projects
 */

import portfolioImg from "../assets/portfolio-screenshot.png";
import loopImg from "../assets/loop-preview.svg";
import leximindImg from "../assets/leximind-preview.svg";
import motorguardImg from "../assets/motorguard-preview.svg";
import ecommerceImg from "../assets/ecommerce-preview.svg";
import chatImg from "../assets/chat-preview.svg";
import weatherImg from "../assets/weather-preview.svg";

const projects = [
  {
    id: "loop-feedback",
    title: "Loop – Feedback Intelligence",
    category: "AI/ML",
    date: "June 2026",
    shortDesc: "An AI-native platform unifying real-time telemetry, conversational context, and telemetry-driven product insights.",
    problem: "Engineering teams struggle to connect fragmented customer feedback, live telemetry, and conversational context, causing delays in crucial product iterations.",
    solution: "Created an AI-powered feedback intelligence platform that parses real-time telemetry, clusters user feedback, and generates actionable engineering insights.",
    contribution: "Developed the full platform using Next.js and TypeScript, integrated AI models for feedback analysis, designed the responsive UI with Tailwind CSS, and implemented real-time data visualization features.",
    features: [
      "Real-time telemetry integration with sub-second stream ingestion",
      "AI-powered sentiment analysis and automated issue clustering",
      "Conversational context mapping connected directly to APM",
      "Unified intelligence dashboard with executive impact summaries",
      "Automated ticket routing and incident alerts for engineering teams",
      "Responsive design optimized for real-time operations centers"
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AI APIs", "Vercel"],
    image: loopImg,
    github: null,
    demo: "https://loop-1-xi.vercel.app/"
  },
  {
    id: "laximind-ai",
    title: "LexiMind AI – Legal Transcription",
    category: "AI/ML",
    date: "Jun 2026",
    shortDesc: "Transforms complex legal audio into precise court-certified transcripts, smart summaries, and multi-language translations.",
    problem: "Legal teams spend hours manually transcribing court proceedings, depositions, and client interviews, risking errors in crucial terminology.",
    solution: "Developed an AI-powered legal transcription platform that automatically converts audio to text, translates multiple languages, and generates intelligent summaries.",
    contribution: "Built the full-stack application integrating ML transcription models, designed the user interface, and implemented real-time processing features.",
    features: [
      "AI-powered audio transcription with 99.4% domain-specific legal accuracy",
      "Multi-language legal translation pipeline (English, Spanish, French)",
      "Intelligent case summary generation with key testimony extraction",
      "Legal terminology detection (Black's Law dictionary integration)",
      "Interactive audio waveform visualizer with synchronized playback",
      "Certified export ready for litigation exhibits and attorney discovery"
    ],
    tech: ["JavaScript", "Express", "Node.js", "Machine Learning APIs", "HTML5", "CSS3"],
    image: leximindImg,
    github: null,
    demo: "https://laxi-mind-ai-six.vercel.app/"
  },
  {
    id: "motorcycle-safety",
    title: "Motorguard – Motorcycle Safety",
    category: "Full-Stack",
    date: "August 2026",
    shortDesc: "High-performance IoT motorcycle safety & group coordination platform built with Rust, Axum, and real-time WebSockets.",
    problem: "Motorcycle riders and convoys lack real-time telemetry tracking, lean angle analytics, and reliable automatic crash detection during remote rides.",
    solution: "Built a comprehensive safety platform using Rust backend with WebSocket for real-time tracking, JWT authentication, and database integration for ride history and emergency contacts.",
    contribution: "Architected and developed the backend system using Rust, Axum framework, and SQLx for database operations. Implemented real-time WebSocket communication, JWT-based authentication, and emergency alert systems.",
    features: [
      "High-throughput Rust & Axum backend handling concurrent telemetry feeds",
      "Real-time GPS tracking and live convoy positioning via WebSockets",
      "Emergency SOS crash detection with automated coordinate broadcast",
      "Rider telemetry HUD monitoring speed, lean angle (24°), and altitude",
      "JWT-based secure authentication with encrypted emergency contacts",
      "Dual SQLite offline caching with cloud PostgreSQL synchronization"
    ],
    tech: ["Rust", "Axum", "Tokio", "SQLx", "SQLite", "PostgreSQL", "WebSocket", "JWT"],
    image: motorguardImg,
    github: null,
    demo: null
  },
  {
    id: "portfolio-website",
    title: "SULTAN_CODES Portfolio",
    category: "Frontend",
    date: "May 2026",
    shortDesc: "Personal developer portfolio featuring interactive 3D WebGL scenes, Framer Motion animations, and modern glassmorphism UI.",
    problem: "Needed a distinctive, high-performance web experience to demonstrate creative engineering capability, 3D graphics, and responsive UI craft.",
    solution: "Built a modern React portfolio featuring Three.js 3D backgrounds, smooth Framer Motion animations, and a glassmorphism design aesthetic.",
    contribution: "Solo project - designed and developed the entire portfolio from concept to deployment, implementing responsive layouts, 3D graphics, and optimized performance.",
    features: [
      "Interactive 3D WebGL background using Three.js and React Three Fiber",
      "MacBook-style interactive project showcase with shared-layout animations",
      "Glassmorphism UI design with customized dark purple aesthetics",
      "Keyboard and touch accessible navigation with reduced-motion support",
      "Complete responsive design tested across mobile, tablet, and ultra-wide",
      "Zero layout shift with optimized SVG and WebP graphics"
    ],
    tech: ["React", "Vite", "Three.js", "React Three Fiber", "Framer Motion", "CSS3"],
    image: portfolioImg,
    github: "https://github.com/sultancodes",
    demo: "https://sultancodes-com.vercel.app/"
  },
  {
    id: "ecommerce-dashboard",
    title: "E-Commerce Analytics Hub",
    category: "Full-Stack",
    date: "Apr 2026",
    shortDesc: "Real-time SaaS merchant dashboard with dynamic revenue charts, sales funnel analytics, and inventory management.",
    problem: "E-commerce retailers struggle with fragmented order data, delayed revenue reporting, and clunky administrative tools.",
    solution: "Developed a full-stack admin dashboard with interactive data visualizations, real-time updates, and a modern component-based UI.",
    contribution: "Designed and implemented the frontend dashboard interface, integrated chart libraries for data visualization, and built responsive layouts with Tailwind CSS.",
    features: [
      "Real-time sales velocity and revenue tracking with animated charts",
      "Conversion funnel analysis and average order value metrics",
      "Live order stream with customer attribution and payment statuses",
      "Instant inventory alert system and low-stock warnings",
      "Custom responsive dashboard layout crafted with Tailwind CSS",
      "Modular TypeScript architecture with reusable chart components"
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    image: ecommerceImg,
    github: null,
    demo: null
  },
  {
    id: "chat-application",
    title: "PulseChat – Real-Time Messenger",
    category: "Full-Stack",
    date: "Mar 2026",
    shortDesc: "Sub-millisecond collaborative messenger with channel broadcasting, typing indicators, and emoji reactions.",
    problem: "Modern remote teams require instant, persistent messaging with low latency, presence tracking, and rich media snippets.",
    solution: "Built a real-time chat application using WebSocket technology for instant message delivery, with support for multiple chat rooms and rich media.",
    contribution: "Implemented real-time bidirectional communication using Socket.io, designed the chat UI with React, and added features like typing indicators and emoji reactions.",
    features: [
      "Real-time bidirectional messaging powered by Socket.io and Node.js",
      "Channel architecture with room-level broadcast isolation",
      "Debounced typing indicators and live member presence status",
      "Syntax-highlighted code block sharing and rich media previews",
      "Instant emoji reactions with animated optimistic UI updates",
      "Mobile-friendly responsive drawer layout with smooth swipe states"
    ],
    tech: ["React", "Socket.io", "Node.js", "Express", "CSS3"],
    image: chatImg,
    github: null,
    demo: null
  },
  {
    id: "weather-app",
    title: "AtmoWeather – Meteorological App",
    category: "Frontend",
    date: "Feb 2026",
    shortDesc: "Dynamic meteorological forecast application featuring animated weather curves, geolocation, and 7-day extended outlooks.",
    problem: "Weather dashboards are often cluttered with ads and poor visual hierarchy, failing to provide immediate atmospheric insights.",
    solution: "Created a weather application that integrates with weather APIs to provide real-time forecasts with an intuitive, animated interface.",
    contribution: "Integrated third-party weather API, implemented geolocation features, designed animated UI elements, and built responsive layouts for optimal viewing.",
    features: [
      "Dynamic weather condition visualization with live temperature curves",
      "Automatic HTML5 browser geolocation and global city search",
      "7-day extended outlook with hourly precipitation and wind vectors",
      "Real-time air quality index (AQI) and UV radiation levels",
      "Instant metric / imperial temperature unit conversion (°C / °F)",
      "Atmospheric dark theme with smooth glassmorphism cards"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Weather API"],
    image: weatherImg,
    github: null,
    demo: null
  }
];

export default projects;
