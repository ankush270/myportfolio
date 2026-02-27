import { useRef, useState, useEffect } from "react";
import { ArrowRight, Download, GraduationCap, Trophy } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useTypewriter from "../hooks/useTypewriter";
import useMagneticEffect from "../hooks/useMagneticEffect";
import Navbar from "./Navbar";
import FloatingTechIcons from "./FloatingTechIcons";

gsap.registerPlugin(ScrollTrigger);

const TYPEWRITER_STRINGS = [
  "Software Engineer",
  "AI & Product Builder",
  "Full Stack Developer",
  "ML Enthusiast",
];

function SplitText({ text, className }) {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="hero-name-letter"
          style={{ animationDelay: `${i * 0.04}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const tick = () => {
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      trail.style.left = `${trailX}px`;
      trail.style.top = `${trailY}px`;
      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", move, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    const interactives = document.querySelectorAll("a, button, .hero-name-letter, .hero-btn");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="hero-cursor-dot pointer-events-none fixed z-9999 -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden lg:block"
        style={{
          width: isHovering ? 48 : 10,
          height: isHovering ? 48 : 10,
          borderRadius: "50%",
          background: isHovering ? "rgba(249,115,22,0.25)" : "#f97316",
          border: isHovering ? "2px solid rgba(249,115,22,0.6)" : "none",
          transition: "width 0.3s ease, height 0.3s ease, background 0.3s ease, border 0.3s ease",
        }}
      />
      <div
        ref={trailRef}
        className="pointer-events-none fixed z-9998 -translate-x-1/2 -translate-y-1/2 hidden lg:block"
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid rgba(249,115,22,0.2)",
          transition: "width 0.2s ease, height 0.2s ease",
        }}
      />
    </>
  );
}


function AmbientGlow() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="hero-glow-orb-1 absolute w-[600px] h-[600px] opacity-0 animate-[hero-glow-drift-1_8s_ease-in-out_infinite_alternate]"
        style={{
          background: "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)",
          top: "5%", left: "-10%",
          filter: "blur(80px)",
        }}
      />
      <div className="hero-glow-orb-2 absolute w-[500px] h-[500px] opacity-0 animate-[hero-glow-drift-2_10s_ease-in-out_infinite_alternate]"
        style={{
          background: "radial-gradient(circle, rgba(251,146,60,0.05) 0%, transparent 70%)",
          bottom: "10%", right: "-8%",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
}

function GridOverlay() {
  return (
    <div className="hero-grid absolute inset-0 z-1 pointer-events-none opacity-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(249,115,22,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(249,115,22,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 0%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, black 0%, transparent 100%)",
      }}
    />
  );
}

export default function HeroSection() {
  const typedText = useTypewriter(TYPEWRITER_STRINGS);
  const sectionRef = useRef(null);
  const btn1Magnetic = useMagneticEffect(0.25);
  const btn2Magnetic = useMagneticEffect(0.25);

  useGSAP(() => {
    const ctx = sectionRef.current;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      ctx.querySelector(".hero-bg"),
      { scale: 1.15, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out" }
    )
      .fromTo(ctx.querySelector(".hero-nav"), { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.3)
      .fromTo(ctx.querySelector(".hero-badge"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.5)

      .fromTo(
        ctx.querySelectorAll(".hero-name .hero-name-letter"),
        { y: 40, opacity: 0, rotateX: -90 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.6, stagger: 0.04, ease: "back.out(1.7)" },
        0.65
      )

      .fromTo(ctx.querySelector(".hero-typewriter"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 1.1)
      .fromTo(
        ctx.querySelectorAll(".hero-desc .hero-desc-word"),
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.02, ease: "power2.out" },
        1.3
      )
      .fromTo(ctx.querySelectorAll(".hero-btn"), { y: 25, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12 }, 1.5)
      .fromTo(ctx.querySelectorAll(".hero-cred-item"), { y: 15, opacity: 0, x: -10 }, { y: 0, opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }, 1.7)
      .fromTo(ctx.querySelector(".hero-right"), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }, 1.0)

      .fromTo(
        ctx.querySelectorAll(".hero-big-name .hero-name-letter"),
        { y: 100, opacity: 0, rotateX: -60 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.03, ease: "power3.out" },
        0.9
      )

      // Ambient glow fade in
      .fromTo(ctx.querySelector(".hero-glow-orb-1"), { opacity: 0 }, { opacity: 1, duration: 2.5, ease: "power2.out" }, 0.3)
      .fromTo(ctx.querySelector(".hero-glow-orb-2"), { opacity: 0 }, { opacity: 1, duration: 2.5, ease: "power2.out" }, 0.6)

      // New: grid overlay
      .fromTo(ctx.querySelector(".hero-grid"), { opacity: 0 }, { opacity: 1, duration: 2 }, 0.5);

    const scrubDefaults = {
      trigger: ctx,
      start: "top top",
      end: "bottom top",
      scrub: true,
    };

    gsap.fromTo(ctx.querySelector(".hero-bg img"),
      { scale: 1, y: 0 },
      {
        scale: 1.15,
        y: -80,
        ease: "none",
        immediateRender: false,
        scrollTrigger: scrubDefaults,
      }
    );

    gsap.fromTo(ctx.querySelector(".hero-overlays"),
      { y: 0 },
      {
        y: -40,
        ease: "none",
        immediateRender: false,
        scrollTrigger: scrubDefaults,
      }
    );

    gsap.fromTo(ctx.querySelector(".hero-nav"),
      { y: 0, opacity: 1 },
      {
        y: -100,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { ...scrubDefaults, start: "top top", end: "40% top" },
      }
    );

    gsap.fromTo(ctx.querySelector(".hero-left"),
      { y: 0, opacity: 1 },
      {
        y: -120,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { ...scrubDefaults, start: "10% top", end: "70% top" },
      }
    );

    gsap.fromTo(ctx.querySelector(".hero-right"),
      { y: 0, opacity: 1 },
      {
        y: -80,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { ...scrubDefaults, start: "15% top", end: "75% top" },
      }
    );

    gsap.fromTo(ctx.querySelector(".hero-big-name"),
      { y: 0 },
      {
        y: -160,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { ...scrubDefaults, start: "5% top", end: "60% top" },
      }
    );

    // Scroll indicator fades out on scroll
  }, { scope: sectionRef });

  const descText = "I design and build intelligent, scalable digital products — from idea to production — for real-world impact.";

  return (
    <section ref={sectionRef} id="home" className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#1a1208]">
      {/* Ambient background glow */}
      <AmbientGlow />

      {/* Subtle grid overlay */}
      <GridOverlay />

      <div className="hero-bg absolute inset-0 z-3 will-change-transform opacity-0">
        <img
          src="/profile.png"
          alt="Ankush Kumar"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-top will-change-transform"
        />
        <div className="hero-overlays absolute inset-0 will-change-transform">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 50% 38%, transparent 0%, rgba(26,18,8,0.45) 45%, rgba(26,18,8,0.85) 70%, rgba(26,18,8,0.97) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#1a1208] via-[#1a1208]/60 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-[#1a1208]/80 via-transparent to-[#1a1208]/70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(26,18,8,0.6) 0%, transparent 40%)",
            }}
          />
        </div>
      </div>

      <div className="hero-nav opacity-0 will-change-transform relative z-5">
        <Navbar />
      </div>

      {/* Custom cursor */}
      <CustomCursor />

      <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-8">
          <div className="hero-left space-y-5 max-w-2xl will-change-transform">
            {/* Animated badge with pulsing dot and glow ring */}
            <div className="hero-badge flex items-center gap-2.5 opacity-0">
              <span className="relative flex h-2 w-2">
                <span className="hero-badge-dot absolute inset-0 bg-orange-500" />
                <span className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-40" />
              </span>
              <span className="text-xs font-medium tracking-wider uppercase text-white/70">
                Available for Work
              </span>
            </div>

            {/* Split-letter animated name with shimmer */}
            <h1 className="hero-name text-4xl sm:text-5xl md:text-6xl font-display font-semibold leading-[1.1]" style={{ perspective: "600px" }}>
              <SplitText text="Ankush Kumar" className="hero-shimmer-text" />
            </h1>

            {/* Glowing typewriter with enhanced cursor */}
            <div className="hero-typewriter h-8 sm:h-10 flex items-center opacity-0">
              <span className="hero-typewriter-glow text-lg sm:text-xl md:text-2xl font-display font-medium text-orange-400">
                {typedText}
              </span>
              <span className="hero-cursor-blink ml-0.5 w-[3px] h-6 sm:h-7 bg-orange-400 inline-block" />
            </div>

            {/* Word-by-word animated description */}
            <p className="hero-desc text-white/60 text-sm sm:text-base leading-relaxed max-w-lg">
              {descText.split(" ").map((word, i) => (
                <span key={i} className="hero-desc-word opacity-0">
                  {word}{" "}
                </span>
              ))}
            </p>

            {/* Magnetic animated buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div {...btn1Magnetic} ref={btn1Magnetic.ref} className="hero-btn-animated-wrap">
                <a
                  href="#projects"
                  className="hero-btn hero-btn-animated inline-flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-7 py-3.5 rounded-full opacity-0"
                >
                  <span className="hero-btn-text">View Projects</span>
                  <ArrowRight size={16} className="hero-btn-arrow relative z-1" />
                  {[...Array(8)].map((_, i) => (
                    <span
                      key={i}
                      className="hero-btn-particle absolute rounded-full pointer-events-none"
                      style={{
                        width: `${2 + Math.random() * 2}px`,
                        height: `${2 + Math.random() * 2}px`,
                        left: `${10 + Math.random() * 80}%`,
                        top: `${10 + Math.random() * 80}%`,
                        background: "rgba(255,255,255,0.7)",
                        animationDelay: `${i * 0.25}s`,
                      }}
                    />
                  ))}
                </a>
              </div>
              <div {...btn2Magnetic} ref={btn2Magnetic.ref}>
                <a
                  href="https://drive.google.com/file/d/1r8RPLccU7hUJonI6LibMZmJzyRm7Z8KX/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn hero-btn-outline inline-flex items-center gap-2.5 border border-white/25 text-white text-sm font-semibold px-7 py-3.5 rounded-full backdrop-blur-sm opacity-0"
                >
                  <span className="relative z-1">Download Resume</span>
                  <Download size={16} className="relative z-1" />
                </a>
              </div>
            </div>

            {/* Stagger-animated credentials */}
            <div className="hero-cred flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
              <span className="hero-cred-item inline-flex items-center gap-1.5 text-xs text-white/40 opacity-0">
                <GraduationCap size={14} className="text-orange-500/70" />
                MCA @ NIT Karnataka
              </span>
              <span className="hidden sm:inline text-white/20 hero-cred-item opacity-0">|</span>
              <span className="hero-cred-item inline-flex items-center gap-1.5 text-xs text-white/40 opacity-0">
                <Trophy size={14} className="text-orange-500/70" />
                National-Level Hackathon Finalist
              </span>
            </div>
          </div>

          <div className="hero-right hidden lg:block max-w-xs space-y-5 opacity-0 will-change-transform">
            <FloatingTechIcons />
            <div className="hero-accent-line w-12 h-[2px] bg-orange-500/50" />
            <p className="text-white/50 text-sm leading-relaxed">
              Building at the intersection of engineering and AI — turning complex
              problems into elegant, production-ready solutions.
            </p>
          </div>
        </div>

        {/* Big name with letter-by-letter entrance */}
        <div className="hero-big-name relative overflow-hidden max-w-7xl mx-auto w-full will-change-transform text-center" style={{ perspective: "800px" }}>
          <h2
            className="text-[clamp(3rem,9vw,10rem)] font-display font-semibold leading-none tracking-tight select-none whitespace-nowrap"
            style={{
              WebkitTextStroke: "2px rgba(255,255,255,0.12)",
              WebkitTextFillColor: "transparent",
              background: "linear-gradient(to top, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.03) 80%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            <SplitText text="Ankush Kumar" />
          </h2>
        </div>
      </div>

    </section>
  );
}
