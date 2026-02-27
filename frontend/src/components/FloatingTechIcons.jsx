import { useRef, useEffect } from "react";
import gsap from "gsap";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiTensorflow,
  SiGraphql,
  SiKubernetes,
} from "react-icons/si";

const TECH_ICONS = [
  { Icon: FaReact, color: "#61DAFB", label: "React", anim: "spin" },
  { Icon: FaNodeJs, color: "#68D96A", label: "Node.js", anim: "pulse" },
  { Icon: FaPython, color: "#5B9BD5", label: "Python", anim: "bounce" },
  { Icon: FaJava, color: "#F89820", label: "Java", anim: "pulse" },
  { Icon: SiTypescript, color: "#4D9FE6", label: "TypeScript", anim: "bounce" },
  { Icon: SiJavascript, color: "#F7DF1E", label: "JavaScript", anim: "pulse" },
  { Icon: SiNextdotjs, color: "#ffffff", label: "Next.js", anim: "spin" },
  { Icon: SiTailwindcss, color: "#38BDF8", label: "Tailwind", anim: "bounce" },
  { Icon: SiMongodb, color: "#5BBF63", label: "MongoDB", anim: "pulse" },
  { Icon: FaDocker, color: "#4DA3E8", label: "Docker", anim: "bounce" },
  { Icon: SiTensorflow, color: "#FF9100", label: "TensorFlow", anim: "spin" },
  { Icon: FaGitAlt, color: "#F06040", label: "Git", anim: "pulse" },
  { Icon: SiGraphql, color: "#E863A8", label: "GraphQL", anim: "spin" },
  { Icon: SiKubernetes, color: "#5B8DE5", label: "Kubernetes", anim: "bounce" },
];

export default function FloatingTechIcons() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(".ft-icon-wrap");
    items.forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, scale: 0, y: 10 },
        {
          opacity: 1, scale: 1, y: 0,
          duration: 0.6,
          delay: 0.3 + i * 0.08,
          ease: "back.out(2)",
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="flex flex-wrap gap-3 mb-1">
      <style>{`
        .ft-icon-svg[data-anim="spin"] { animation: ft-spin 8s linear infinite; }
        .ft-icon-svg[data-anim="pulse"] { animation: ft-pulse 1.2s ease-in-out infinite; }
        .ft-icon-svg[data-anim="bounce"] { animation: ft-bounce 0.9s ease-in-out infinite; }
        .ft-icon-glow-anim { animation: ft-glow 2s ease-in-out infinite; }
        @keyframes ft-spin { to { transform: rotate(360deg); } }
        @keyframes ft-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
        @keyframes ft-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes ft-glow { 0%, 100% { opacity: 0.25; transform: translate(-50%,-50%) scale(1); } 50% { opacity: 0.4; transform: translate(-50%,-50%) scale(1.2); } }
      `}</style>
      {TECH_ICONS.map(({ Icon, color, label, anim }) => (
        <div
          key={label}
          className="ft-icon-wrap relative opacity-0"
          title={label}
        >
          <div
            className="ft-icon-glow ft-icon-glow-anim absolute rounded-full"
            style={{
              background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
              width: 44,
              height: 44,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: 0.25,
              filter: "blur(6px)",
            }}
          />
          <div
            className="ft-icon-svg relative"
            data-anim={anim}
            style={{ display: "inline-flex" }}
          >
            <Icon size={22} color={color} />
          </div>
        </div>
      ))}
    </div>
  );
}
