import { useRef, useState, useCallback } from "react";
import { Code2, Globe, Brain, Wrench } from "lucide-react";
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
  SiCypress,
  SiFastapi,
  SiMysql,
  SiMongodb,
  SiNumpy,
  SiPandas,
  SiScipy,
  SiJupyter,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
  SiDocker,
  SiAmazonwebservices,
  SiTensorflow,
  SiPytorch,
  SiLangchain,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  {
    icon: Code2,
    gradient: "from-blue-500 to-cyan-400",
    glowColor: "rgba(59,130,246,0.5)",
    accentColor: "#3B82F6",
    title: "Languages & Web",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB", level: 92 },
      { name: "C++", icon: SiCplusplus, color: "#00599C", level: 82 },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 88 },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6", level: 85 },
      { name: "HTML", icon: SiHtml5, color: "#E34F26", level: 90 },
      { name: "CSS", icon: SiCss3, color: "#1572B6", level: 88 },
    ],
  },
  {
    icon: Globe,
    gradient: "from-purple-500 to-violet-400",
    glowColor: "rgba(139,92,246,0.5)",
    accentColor: "#8B5CF6",
    title: "Frameworks & DB",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB", level: 90 },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E", level: 88 },
      { name: "Express.js", icon: SiExpress, color: "#ffffff", level: 86 },
      { name: "Flask", icon: SiFlask, color: "#ffffff", level: 84 },
      { name: "FastAPI", icon: SiFastapi, color: "#009688", level: 82 },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", level: 90 },
      { name: "Cypress", icon: SiCypress, color: "#69D3A7", level: 75 },
      { name: "MySQL", icon: SiMysql, color: "#4479A1", level: 85 },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: 83 },
    ],
  },
  {
    icon: Brain,
    gradient: "from-orange-500 to-amber-400",
    glowColor: "rgba(249,115,22,0.5)",
    accentColor: "#F97316",
    title: "ML & AI",
    skills: [
      { name: "NumPy", icon: SiNumpy, color: "#013243", level: 88 },
      { name: "Pandas", icon: SiPandas, color: "#150458", level: 90 },
      { name: "SciPy", icon: SiScipy, color: "#8CAAE6", level: 80 },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", level: 78 },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C", level: 76 },
      { name: "LangChain", icon: SiLangchain, color: "#1C3C3C", level: 80 },
      { name: "Jupyter", icon: SiJupyter, color: "#F37626", level: 90 },
    ],
  },
  {
    icon: Wrench,
    gradient: "from-amber-500 to-yellow-400",
    glowColor: "rgba(245,158,11,0.5)",
    accentColor: "#F59E0B",
    title: "Tools & DevOps",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032", level: 90 },
      { name: "GitHub", icon: SiGithub, color: "#ffffff", level: 92 },
      { name: "Docker", icon: SiDocker, color: "#2496ED", level: 80 },
      { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900", level: 78 },
      { name: "VS Code", icon: VscVscode, color: "#007ACC", level: 95 },
    ],
  },
];

function TiltCard({ children, className, glowColor, accentColor, style }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [sparks, setSparks] = useState([]);
  const sparkCounter = useRef(0);

  const handleMouseMove = useCallback((e) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setTilt({ x: (y - 0.5) * -18, y: (x - 0.5) * 18 });
      setMousePos({ x: x * 100, y: y * 100 });

      if (Math.random() > 0.7) {
        sparkCounter.current += 1;
        setSparks((prev) => [
          ...prev.slice(-6),
          { id: sparkCounter.current, x: x * 100, y: y * 100, dx: (Math.random() - 0.5) * 50, dy: (Math.random() - 0.5) * 50 },
        ]);
      }
    });
  }, []);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setSparks([]);
  }, []);

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? "scale(1.03)" : "scale(1)"}`,
        transition: isHovered ? "transform 0.1s ease-out" : "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      <div
        className="te-border-glow absolute inset-0 rounded-2xl pointer-events-none z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `conic-gradient(from ${Math.atan2(mousePos.y - 50, mousePos.x - 50) * (180 / Math.PI)}deg at ${mousePos.x}% ${mousePos.y}%, ${accentColor || "#f97316"}40, transparent 40%, transparent 60%, ${accentColor || "#f97316"}20 100%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-200 z-0"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(300px circle at ${mousePos.x}% ${mousePos.y}%, ${glowColor || "rgba(249,115,22,0.1)"}, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-0 te-card-shimmer"
        style={{ opacity: isHovered ? 1 : 0 }}
      />
      {sparks.map(({ id, x, y, dx, dy }) => (
        <div
          key={id}
          className="te-spark absolute w-1 h-1 rounded-full pointer-events-none z-20"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            backgroundColor: accentColor || "#f97316",
            boxShadow: `0 0 6px ${accentColor || "#f97316"}`,
            "--spark-dx": `${dx}px`,
            "--spark-dy": `${dy}px`,
          }}
        />
      ))}
      <div
        className="absolute left-0 w-px h-12 pointer-events-none z-0 transition-all duration-300"
        style={{ top: `${mousePos.y}%`, transform: "translateY(-50%)", opacity: isHovered ? 0.5 : 0, background: `linear-gradient(transparent, ${accentColor || "#f97316"}, transparent)` }}
      />
      <div
        className="absolute right-0 w-px h-12 pointer-events-none z-0 transition-all duration-300"
        style={{ top: `${mousePos.y}%`, transform: "translateY(-50%)", opacity: isHovered ? 0.5 : 0, background: `linear-gradient(transparent, ${accentColor || "#f97316"}, transparent)` }}
      />
      {children}
    </div>
  );
}

function SkillChip({ name, icon: Icon, color, level, isVisible }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="te-skill-chip flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all duration-300 cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${color}12` : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? color + "30" : "rgba(255,255,255,0.06)"}`,
        transform: hovered ? "translateY(-2px) scale(1.04)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 4px 15px ${color}20, 0 0 0 1px ${color}15` : "none",
      }}
    >
      <div
        className="flex items-center justify-center w-5 h-5 rounded shrink-0 transition-all duration-300"
        style={{
          transform: hovered ? "rotate(-10deg) scale(1.15)" : "rotate(0) scale(1)",
        }}
      >
        <Icon size={12} style={{ color }} />
      </div>
      <span className="text-[11px] text-white/55 whitespace-nowrap transition-colors duration-300" style={{ color: hovered ? "rgba(255,255,255,0.9)" : undefined }}>
        {name}
      </span>
      {/* Tiny level bar */}
      <div className="w-8 h-0.5 rounded-full bg-white/5 overflow-hidden ml-auto shrink-0">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${level}%` : "0%",
            background: color,
            boxShadow: hovered ? `0 0 4px ${color}` : "none",
          }}
        />
      </div>
    </div>
  );
}

function FloatingParticles({ color, count = 4 }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="te-floating-particle absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: color,
            left: `${15 + Math.random() * 70}%`,
            top: `${15 + Math.random() * 70}%`,
            animationDelay: `${i * 0.6}s`,
            animationDuration: `${2.5 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function TechExpertise() {
  const sectionRef = useRef(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useGSAP(() => {
    const ctx = sectionRef.current;

    const scrubDefaults = {
      trigger: ctx,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    };

    gsap.to(ctx.querySelector(".te-bg-glow"), {
      y: -40,
      ease: "none",
      scrollTrigger: scrubDefaults,
    });

    gsap.fromTo(
      ctx.querySelector(".te-label"),
      { x: -40, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".te-label"), start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".te-title"),
      { y: 40, opacity: 0, filter: "blur(8px)" },
      {
        y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".te-title"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".te-subtitle"),
      { y: 20, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".te-subtitle"), start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelectorAll(".te-card"),
      { y: 60, opacity: 0, rotateX: 6 },
      {
        y: 0, opacity: 1, rotateX: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".te-grid"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    ScrollTrigger.create({
      trigger: ctx.querySelector(".te-grid"),
      start: "top 80%",
      onEnter: () => setBarsVisible(true),
    });

    gsap.to(ctx.querySelector(".te-grid"), {
      y: -20,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "30% bottom", end: "bottom top" },
    });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="expertise" className="relative py-20 md:py-28 overflow-x-clip">
      <div className="te-bg-glow absolute inset-0 will-change-transform" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(249,115,22,0.05) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 70%, rgba(139,92,246,0.03) 0%, transparent 50%), radial-gradient(ellipse 40% 40% at 20% 70%, rgba(59,130,246,0.03) 0%, transparent 50%)" }} />

      <div className="absolute inset-0 opacity-[0.012]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="te-label flex items-center justify-center gap-2.5 mb-4 opacity-0">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 te-header-dot" />
              <span className="w-1 h-1 rounded-full bg-orange-400/60 te-header-dot" />
              <span className="w-0.5 h-0.5 rounded-full bg-orange-300/40 te-header-dot" />
            </div>
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/60">Technical Arsenal</span>
            <div className="flex items-center gap-1.5">
              <span className="w-0.5 h-0.5 rounded-full bg-orange-300/40 te-header-dot" />
              <span className="w-1 h-1 rounded-full bg-orange-400/60 te-header-dot" />
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 te-header-dot" />
            </div>
          </div>

          <h2 className="te-title text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-[1.1] mb-3 opacity-0">
            <span className="te-title-gradient">Tech Expertise</span>
          </h2>

          <p className="te-subtitle text-white/35 text-sm max-w-md mx-auto leading-relaxed opacity-0">
            Technologies I use to build
            <span className="text-white/50"> robust</span>,
            <span className="text-white/50"> scalable</span> &amp;
            <span className="text-white/50"> intelligent</span> solutions.
          </p>
        </div>

        {/* Compact cards grid */}
        <div className="te-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 will-change-transform">
          {CATEGORIES.map(({ icon: CatIcon, gradient, glowColor, accentColor, title, skills }) => (
            <TiltCard
              key={title}
              className="te-card relative rounded-2xl border border-white/6 overflow-hidden cursor-default opacity-0"
              glowColor={glowColor.replace("0.5", "0.1")}
              accentColor={accentColor}
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <FloatingParticles color={accentColor} />

              <div className="relative z-10 p-4 md:p-5">
                {/* Card header */}
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`relative w-8 h-8 rounded-lg bg-linear-to-br ${gradient} p-px shrink-0`}>
                    <div className="w-full h-full rounded-lg bg-[#1a1208] flex items-center justify-center">
                      <CatIcon size={15} style={{ color: accentColor }} />
                    </div>
                    <div className="absolute inset-0 rounded-lg te-icon-pulse" style={{ boxShadow: `0 0 0 0 ${glowColor}` }} />
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">{title}</h3>
                  <span className="ml-auto text-[10px] text-white/20 font-mono">{skills.length}</span>
                </div>

                {/* Compact chip grid */}
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <SkillChip key={skill.name} {...skill} isVisible={barsVisible} />
                  ))}
                </div>
              </div>

              <div
                className="absolute bottom-0 left-[10%] right-[10%] h-px te-bottom-glow"
                style={{ background: `linear-gradient(90deg, transparent, ${accentColor}30, transparent)` }}
              />
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
