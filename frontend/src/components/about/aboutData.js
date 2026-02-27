import {
  Code2,
  Brain,
  Rocket,
  Server,
  GraduationCap,
  Briefcase,
  Trophy,
} from "lucide-react";

export const TIMELINE = [
  {
    year: "2025",
    title: "National Hackathon Recognition",
    bullets: [
      "Semi-finalist at Adobe India Hackathon 2025.",
      "2nd Runner-up at Hackaverse 5.0 (NITK).",
      "4th Place at Salesforce Product Jam.",
      "Built TradeWave — an AI-powered algorithmic trading backtesting platform.",
    ],
    icon: Trophy,
    accent: "orange",
  },
  {
    year: "2024",
    title: "Freelancing & Real-World Projects",
    bullets: [
      "Began freelancing and delivered full-stack web solutions for real clients.",
      "Built scalable apps using React, Node.js, Flask, and modern AI tools.",
      "Focused on production-ready code, clean UI, and efficient backends.",
      "Strengthened problem-solving through real client requirements and deadlines.",
    ],
    icon: Briefcase,
    accent: "amber",
  },
  {
    year: "2023",
    title: "MCA @ NIT Karnataka",
    bullets: [
      "Started Master of Computer Applications at NIT Surathkal.",
      "Built & deployed the NITK Hostel Management Portal — a full-stack platform using React, Node.js, and MongoDB.",
    ],
    icon: GraduationCap,
    accent: "blue",
  },
];

export const ACCENT_MAP = {
  orange: {
    dot: "bg-orange-500",
    ring: "ring-orange-500/30",
    text: "text-orange-400",
    glow: "shadow-orange-500/20",
    bg: "bg-orange-500/10",
  },
  amber: {
    dot: "bg-amber-500",
    ring: "ring-amber-500/30",
    text: "text-amber-400",
    glow: "shadow-amber-500/20",
    bg: "bg-amber-500/10",
  },
  blue: {
    dot: "bg-blue-500",
    ring: "ring-blue-500/30",
    text: "text-blue-400",
    glow: "shadow-blue-500/20",
    bg: "bg-blue-500/10",
  },
  emerald: {
    dot: "bg-emerald-500",
    ring: "ring-emerald-500/30",
    text: "text-emerald-400",
    glow: "shadow-emerald-500/20",
    bg: "bg-emerald-500/10",
  },
};

export const SKILLS = [
  { icon: Code2, label: "Full Stack Development", color: "text-orange-400", pct: 92 },
  { icon: Brain, label: "AI & Machine Learning", color: "text-amber-400", pct: 85 },
  { icon: Server, label: "Backend & APIs", color: "text-yellow-400", pct: 90 },
  { icon: Rocket, label: "Product Building", color: "text-orange-300", pct: 88 },
];

export const STATS = [
  {
    value: 12, suffix: "+", label: "Production Apps", icon: Rocket,
    color: "text-blue-400", gradient: "from-blue-500 to-cyan-400",
    glowColor: "rgba(59,130,246,0.5)", bgGlow: "rgba(59,130,246,0.08)",
  },
  {
    value: 4, suffix: "+", label: "Hackathon Wins", icon: Trophy,
    color: "text-amber-400", gradient: "from-amber-500 to-yellow-300",
    glowColor: "rgba(245,158,11,0.5)", bgGlow: "rgba(245,158,11,0.08)",
  },
  {
    value: 5, suffix: "+", label: "Freelance Projects", icon: Briefcase,
    color: "text-emerald-400", gradient: "from-emerald-500 to-teal-300",
    glowColor: "rgba(16,185,129,0.5)", bgGlow: "rgba(16,185,129,0.08)",
  },
];
