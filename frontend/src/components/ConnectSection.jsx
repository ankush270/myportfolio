import { useRef, useState, useCallback, useEffect } from "react";
import {
  Github,
  FileDown,
  Linkedin,
  Mail,
  ArrowUpRight,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  {
    icon: Github,
    label: "GitHub",
    value: "500+ Commits",
    description: "Check out my open-source work and projects",
    href: "https://github.com/ankush270",
    gradient: "from-gray-400 to-white",
    glowColor: "rgba(255,255,255,0.15)",
    bgAccent: "bg-white/5",
    hoverBorder: "hover:border-white/30",
    ringColor: "ring-white/20",
  },
  {
    icon: FileDown,
    label: "Resume",
    value: "Download CV",
    description: "Get a detailed overview of my experience",
    href: "https://drive.google.com/file/d/1r8RPLccU7hUJonI6LibMZmJzyRm7Z8KX/view?usp=sharing",
    gradient: "from-blue-400 to-cyan-300",
    glowColor: "rgba(59,130,246,0.2)",
    bgAccent: "bg-blue-500/5",
    hoverBorder: "hover:border-blue-400/30",
    ringColor: "ring-blue-400/20",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Let's Connect",
    description: "Professional networking and endorsements",
    href: "https://linkedin.com/in/ankushkumar7",
    gradient: "from-blue-500 to-blue-300",
    glowColor: "rgba(59,130,246,0.25)",
    bgAccent: "bg-blue-500/5",
    hoverBorder: "hover:border-blue-500/30",
    ringColor: "ring-blue-500/20",
  },
  {
    icon: Mail,
    label: "Email Me",
    value: "Get in Touch",
    description: "Drop me a message anytime",
    href: "mailto:ankushkumar61262@gmail.com",
    gradient: "from-orange-400 to-amber-300",
    glowColor: "rgba(249,115,22,0.25)",
    bgAccent: "bg-orange-500/5",
    hoverBorder: "hover:border-orange-400/30",
    ringColor: "ring-orange-400/20",
  },
];

function MagneticCard({
  icon: Icon,
  label,
  value,
  description,
  href,
  gradient,
  glowColor,
  bgAccent,
  hoverBorder,
  ringColor,
  index,
}) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      gsap.to(cardRef.current, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 800,
      });

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: x - 150,
          y: y - 150,
          opacity: 1,
          duration: 0.3,
        });
      }
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.4)",
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
    }
  }, []);

  return (
    <a
      ref={cardRef}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`connect-card group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/6 ${hoverBorder} ${bgAccent} p-4 md:p-5 transition-colors duration-500 will-change-transform opacity-0`}
      style={{ transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow follower */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute h-[300px] w-[300px] rounded-full opacity-0"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Animated border glow */}
      <div className="connect-border-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ "--glow-color": glowColor }}
      />

      {/* Shimmer overlay */}
      <div className="connect-card-shimmer pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100" />

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className="connect-float-particle pointer-events-none absolute rounded-full"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${15 + Math.random() * 70}%`,
            bottom: `${10 + Math.random() * 30}%`,
            background: `linear-gradient(135deg, ${glowColor}, transparent)`,
            "--particle-delay": `${i * 0.6}s`,
            "--particle-dur": `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Card content */}
      <div className="relative z-10">
        {/* Icon + arrow row */}
        <div className="flex items-start justify-between mb-3">
          <div className="relative">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${bgAccent} border border-white/6 group-hover:border-white/12 transition-all duration-500 group-hover:scale-110`}
              style={{ transform: "translateZ(20px)" }}
            >
              <Icon
                size={20}
                className="transition-transform duration-500 group-hover:scale-110"
                style={{ color: glowColor.replace(/[\d.]+\)$/, "1)") }}
                strokeWidth={1.5}
              />
            </div>
            {/* Pulse ring */}
            <div
              className={`connect-icon-pulse absolute inset-0 rounded-xl ring-1 ${ringColor}`}
            />
          </div>
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/4 border border-white/6 group-hover:bg-white/8 group-hover:border-white/15 transition-all duration-500 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
            style={{ transform: "translateZ(15px)" }}
          >
            <ArrowUpRight
              size={14}
              className="text-white/40 group-hover:text-white/80 transition-colors duration-300"
            />
          </div>
        </div>

        {/* Label + value */}
        <div style={{ transform: "translateZ(12px)" }}>
          <p className="text-[10px] font-medium tracking-widest uppercase text-white/30 mb-1">
            {label}
          </p>
          <h3
            className={`text-base font-bold bg-linear-to-r ${gradient} bg-clip-text text-transparent transition-all duration-500`}
          >
            {value}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p
        className="relative z-10 mt-2.5 text-xs text-white/30 group-hover:text-white/50 transition-colors duration-500 leading-relaxed"
        style={{ transform: "translateZ(8px)" }}
      >
        {description}
      </p>

      {/* Bottom accent bar */}
      <div className="connect-accent-bar absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
        }}
      />
    </a>
  );
}

function EmailCopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText("ankush@example.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <button
      onClick={handleCopy}
      className="connect-copy-btn group/copy inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/3 px-4 py-2 text-xs text-white/50 hover:text-white/80 hover:border-white/20 hover:bg-white/6 transition-all duration-300"
    >
      {copied ? (
        <>
          <Check size={12} className="text-green-400" />
          <span className="text-green-400">Copied!</span>
        </>
      ) : (
        <>
          <Copy size={12} />
          <span>ankushkumar61262@gmail.com</span>
        </>
      )}
    </button>
  );
}

function FloatingOrb({ delay, size, x, y, color }) {
  const orbRef = useRef(null);

  useEffect(() => {
    if (!orbRef.current) return;
    gsap.to(orbRef.current, {
      y: "+=30",
      x: "+=15",
      duration: 4 + Math.random() * 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay,
    });
  }, [delay]);

  return (
    <div
      ref={orbRef}
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: "blur(60px)",
        opacity: 0.3,
      }}
    />
  );
}

export default function ConnectSection() {
  const sectionRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  useGSAP(
    () => {
      const ctx = sectionRef.current;
      if (!ctx) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ctx,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        ctx.querySelector(".connect-badge"),
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
      )
        .fromTo(
          ctx.querySelector(".connect-headline"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          ctx.querySelector(".connect-subline"),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ctx.querySelectorAll(".connect-card"),
          { y: 60, opacity: 0, scale: 0.9, rotateX: 15 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .fromTo(
          ctx.querySelector(".connect-bottom"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        );

      gsap.to(ctx.querySelectorAll(".connect-card"), {
        y: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ctx,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="connect"
      className="relative py-16 md:py-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background ambient orbs */}
      <FloatingOrb delay={0} size="250px" x="-5%" y="20%" color="rgba(249,115,22,0.08)" />
      <FloatingOrb delay={1.5} size="220px" x="75%" y="10%" color="rgba(59,130,246,0.06)" />
      <FloatingOrb delay={3} size="200px" x="40%" y="60%" color="rgba(249,115,22,0.05)" />

      {/* Mouse-tracking spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(249,115,22,0.04), transparent 60%)`,
        }}
      />

      {/* Grid pattern background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          {/* Badge */}
          <div className="connect-badge inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/3 px-3 py-1.5 mb-5 opacity-0">
            <span className="relative flex h-2 w-2">
              <span className="connect-badge-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50">
              Available for opportunities
            </span>
          </div>

          {/* Headline */}
          <h2 className="connect-headline connect-title-gradient text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 opacity-0">
            Let's Build Something
            <br />
            <span className="text-white">Amazing Together</span>
          </h2>

          {/* Sub-headline */}
          <p className="connect-subline max-w-md mx-auto text-sm md:text-base text-white/35 leading-relaxed opacity-0">
            Whether it's a project, collaboration, or just a conversation
            — I'm always excited to connect.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-10 md:mb-12">
          {LINKS.map((link, i) => (
            <MagneticCard key={link.label} {...link} index={i} />
          ))}
        </div>

        {/* Bottom CTA Area */}
        <div className="connect-bottom text-center opacity-0">
          {/* Divider with glow */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-linear-to-r from-transparent to-white/10" />
            <Sparkles size={12} className="text-orange-500/50" />
            <div className="h-px w-12 bg-linear-to-l from-transparent to-white/10" />
          </div>

          <p className="text-xs text-white/25 mb-3">
            Prefer email? Copy my address below
          </p>

          <EmailCopyButton />

          {/* Status line */}
          <div className="mt-6 flex items-center justify-center gap-3 text-[11px] text-white/20">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500/60 connect-status-pulse" />
              Currently available
            </span>
            <span className="text-white/10">|</span>
            <span>Based in India</span>
            <span className="text-white/10">|</span>
            <span>Open to remote</span>
          </div>
        </div>
      </div>
    </section>
  );
}
