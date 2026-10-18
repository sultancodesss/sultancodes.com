/**
 * Centralized skills data
 * Organized by category without arbitrary percentage levels
 */

import {
  FaReact,
  FaJs,
  FaCss3Alt,
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaPython,
  FaRust,
  FaDatabase
} from "react-icons/fa";
import {
  SiExpress,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiSocketdotio,
  SiPostgresql,
  SiSqlite
} from "react-icons/si";

const skills = {
  programmingLanguages: [
    { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
    { name: "Python", icon: FaPython, color: "#3776ab" },
    { name: "Rust", icon: FaRust, color: "#ce422b" },
    { name: "HTML5", icon: FaHtml5, color: "#e34c26" },
    { name: "CSS3", icon: FaCss3Alt, color: "#264de4" }
  ],
  frontend: [
    { name: "React", icon: FaReact, color: "#61dafb" },
    { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
    { name: "Framer Motion", icon: FaReact, color: "#bb4b96" }
  ],
  backend: [
    { name: "Node.js", icon: FaNodeJs, color: "#68a063" },
    { name: "Express", icon: SiExpress, color: "#ffffff" },
    { name: "Axum", icon: FaRust, color: "#ce422b" },
    { name: "Socket.io", icon: SiSocketdotio, color: "#010101" }
  ],
  databases: [
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
    { name: "SQLite", icon: SiSqlite, color: "#003b57" },
    { name: "SQLx", icon: FaDatabase, color: "#ff6b35" }
  ],
  aiMl: [
    { name: "Machine Learning APIs", icon: FaPython, color: "#ff6b6b" },
    { name: "AI Integration", icon: FaPython, color: "#4ecdc4" }
  ],
  tools: [
    { name: "Git", icon: FaGitAlt, color: "#f05032" },
    { name: "Vite", icon: FaJs, color: "#646cff" },
    { name: "JWT", icon: FaNodeJs, color: "#d63aff" },
    { name: "WebSocket", icon: SiSocketdotio, color: "#010101" }
  ],
  design: [
    { name: "Figma", icon: FaFigma, color: "#a259ff" }
  ]
};

// Featured skills for About section (subset of most relevant skills)
export const featuredSkills = [
  { name: "React", icon: FaReact, color: "#61dafb" },
  { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: FaNodeJs, color: "#68a063" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Python", icon: FaPython, color: "#3776ab" },
  { name: "Rust", icon: FaRust, color: "#ce422b" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" }
];

// Skill categories for Projects section
export const skillCategories = skills;

export default skills;
