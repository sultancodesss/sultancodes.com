/**
 * Centralized projects data
 * Single source of truth for all portfolio projects
 */

const projects = [
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Frontend",
    date: "May 2026",
    shortDesc: "Personal portfolio with 3D WebGL animations, glassmorphism UI, and fully responsive design.",
    problem: "Needed a professional online presence to showcase development skills and projects to potential employers and clients.",
    solution: "Built a modern React portfolio featuring Three.js 3D backgrounds, smooth Framer Motion animations, and a glassmorphism design aesthetic.",
    contribution: "Solo project - designed and developed the entire portfolio from concept to deployment, implementing responsive layouts, 3D graphics, and optimized performance.",
    features: [
      "Interactive 3D WebGL background using Three.js and React Three Fiber",
      "Smooth scroll animations with Framer Motion",
      "Glassmorphism UI with backdrop filters",
      "Fully responsive design for all screen sizes",
      "Contact form integration",
      "Dark theme with purple accent gradients"
    ],
    tech: ["React", "Vite", "Three.js", "React Three Fiber", "Framer Motion", "CSS3"],
    image: "/src/assets/code.png",
    github: null,
    demo: null
  },
  {
    id: "ecommerce-dashboard",
    title: "E-Commerce Dashboard",
    category: "Full-Stack",
    date: "Apr 2026",
    shortDesc: "Full-stack dashboard with real-time analytics, chart visualisations, and modern UI system.",
    problem: "E-commerce businesses need comprehensive dashboards to track sales, inventory, and customer analytics in real-time.",
    solution: "Developed a full-stack admin dashboard with interactive data visualizations, real-time updates, and a modern component-based UI.",
    contribution: "Designed and implemented the frontend dashboard interface, integrated chart libraries for data visualization, and built responsive layouts with Tailwind CSS.",
    features: [
      "Real-time sales and revenue analytics",
      "Interactive charts and data visualizations",
      "Inventory management interface",
      "Customer analytics and insights",
      "Responsive design with Tailwind CSS",
      "Modern UI component system"
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    image: "/src/assets/code.png",
    github: null,
    demo: null
  },
  {
    id: "chat-application",
    title: "Chat Application",
    category: "Full-Stack",
    date: "Mar 2026",
    shortDesc: "Real-time messaging app with typing indicators, file sharing, and emoji reactions.",
    problem: "Modern communication requires instant, real-time messaging with rich features like typing indicators and media sharing.",
    solution: "Built a real-time chat application using WebSocket technology for instant message delivery, with support for multiple chat rooms and rich media.",
    contribution: "Implemented real-time bidirectional communication using Socket.io, designed the chat UI with React, and added features like typing indicators and emoji reactions.",
    features: [
      "Real-time bidirectional messaging with Socket.io",
      "Typing indicators and read receipts",
      "File and image sharing",
      "Emoji reactions and rich text support",
      "Multiple chat rooms",
      "Responsive mobile-first design"
    ],
    tech: ["React", "Socket.io", "Node.js", "Express", "CSS3"],
    image: "/src/assets/code.png",
    github: null,
    demo: null
  },
  {
    id: "weather-app",
    title: "Weather App",
    category: "Frontend",
    date: "Feb 2026",
    shortDesc: "Beautiful weather app with animated forecasts, location detection, and 7-day outlook.",
    problem: "Users need quick, visually appealing access to weather information with accurate forecasts and location-based data.",
    solution: "Created a weather application that integrates with weather APIs to provide real-time forecasts with an intuitive, animated interface.",
    contribution: "Integrated third-party weather API, implemented geolocation features, designed animated UI elements, and built responsive layouts for optimal viewing.",
    features: [
      "Real-time weather data from API integration",
      "Automatic location detection",
      "7-day forecast with hourly breakdown",
      "Animated weather icons and transitions",
      "Temperature unit conversion (°C/°F)",
      "Search by city or ZIP code"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Weather API"],
    image: "/src/assets/code.png",
    github: null,
    demo: null
  },
  {
    id: "laximind-ai",
    title: "LaxiMind AI",
    category: "AI/ML",
    date: "Jun 2026",
    shortDesc: "LaxiMind AI transforms legal audio into accurate transcripts, translations, and smart summaries in minutes.",
    problem: "Legal professionals waste hours transcribing court proceedings, depositions, and client meetings manually, leading to delays and potential errors.",
    solution: "Developed an AI-powered legal transcription platform that automatically converts audio to text, translates multiple languages, and generates intelligent summaries.",
    contribution: "Built the full-stack application integrating ML transcription models, designed the user interface, and implemented real-time processing features.",
    features: [
      "AI-powered audio transcription with high accuracy",
      "Multi-language translation support",
      "Intelligent summary generation",
      "Legal terminology optimization",
      "Fast processing pipeline",
      "User-friendly web interface"
    ],
    tech: ["JavaScript", "Express", "Node.js", "Machine Learning APIs", "HTML5", "CSS3"],
    image: "/src/assets/code.png",
    github: null,
    demo: "https://laxi-mind-ai-six.vercel.app/"
  },
  {
    id: "loop-feedback",
    title: "Loop – Human & Artificial Feedback Intelligence",
    category: "AI/ML",
    date: "June 2026",
    shortDesc: "An AI-native intelligence platform that connects real-time telemetry, user feedback, and conversational context to help engineering teams make faster, smarter product decisions.",
    problem: "Engineering teams struggle to connect fragmented user feedback, telemetry data, and contextual insights, leading to slower decision-making and missed opportunities.",
    solution: "Created an AI-powered intelligence platform that unifies real-time telemetry, user feedback, and conversational context into actionable insights for product teams.",
    contribution: "Developed the full platform using Next.js and TypeScript, integrated AI models for feedback analysis, designed the responsive UI with Tailwind CSS, and implemented real-time data visualization features.",
    features: [
      "Real-time telemetry integration",
      "AI-powered feedback analysis",
      "Conversational context mapping",
      "Unified intelligence dashboard",
      "Smart product insights",
      "Team collaboration features"
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AI APIs", "Vercel"],
    image: "/src/assets/code.png",
    github: null,
    demo: "https://loop-1-xi.vercel.app/"
  },
  {
    id: "motorcycle-safety",
    title: "Motorcycle Safety Platform",
    category: "Full-Stack",
    date: "August 2026",
    shortDesc: "A smart motorcycle safety and group-riding platform designed for real-time ride tracking, group coordination, and emergency assistance.",
    problem: "Motorcycle riders need reliable tools for group coordination, real-time location tracking, and emergency response during rides, especially on long trips or unfamiliar routes.",
    solution: "Built a comprehensive safety platform using Rust backend with WebSocket for real-time tracking, JWT authentication, and database integration for ride history and emergency contacts.",
    contribution: "Architected and developed the backend system using Rust, Axum framework, and SQLx for database operations. Implemented real-time WebSocket communication, JWT-based authentication, and emergency alert systems.",
    features: [
      "Real-time GPS tracking with WebSocket",
      "Group ride coordination and chat",
      "Emergency SOS with location broadcast",
      "Ride history and statistics",
      "JWT-based secure authentication",
      "SQLite and PostgreSQL database support"
    ],
    tech: ["Rust", "Axum", "Tokio", "SQLx", "SQLite", "PostgreSQL", "WebSocket", "JWT"],
    image: "/src/assets/code.png",
    github: null,
    demo: null
  }
];

export default projects;
