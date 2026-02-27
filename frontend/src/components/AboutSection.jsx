import { useRef, useState, lazy, Suspense } from "react";
import { GraduationCap, Briefcase, MapPin, ChevronRight, Quote } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { TIMELINE, SKILLS, STATS } from "./about/aboutData";
import GlowCard from "./about/GlowCard";
import StatCard from "./about/StatCard";
import TimelineItem from "./about/TimelineItem";
import SkillBar from "./about/SkillBar";

// Lazy-load Three.js globe — only loads when About section is rendered
const SpinningGlobe = lazy(() => import("./about/SpinningGlobe"));

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [activeTimeline, setActiveTimeline] = useState(null);

  useGSAP(() => {
    const ctx = sectionRef.current;

    const scrubDefaults = {
      trigger: ctx,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    };

    gsap.to(ctx.querySelector(".about-glow"), {
      y: -60,
      ease: "none",
      scrollTrigger: scrubDefaults,
    });

    gsap.to(ctx.querySelector(".about-header"), {
      y: -30,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "top 80%", end: "60% top" },
    });

    gsap.to(ctx.querySelector(".about-left"), {
      y: -20,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "20% bottom", end: "80% top" },
    });

    gsap.to(ctx.querySelector(".about-right"), {
      y: -35,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "20% bottom", end: "80% top" },
    });

    gsap.to(ctx.querySelector(".stats-row"), {
      y: -25,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "50% bottom", end: "bottom top" },
    });

    // --- Entrance animations ---

    gsap.fromTo(
      ctx.querySelector(".about-label"),
      { x: -60, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-label"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".about-heading"),
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-heading"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".about-subheading"),
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, delay: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-subheading"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".about-globe-wrap"),
      { scale: 0.7, opacity: 0, rotate: -15 },
      {
        scale: 1, opacity: 1, rotate: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-globe-wrap"), start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".about-quote"),
      { x: -40, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-quote"), start: "top 82%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelectorAll(".about-para"),
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".about-story"), start: "top 80%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelectorAll(".about-tag"),
      { y: 20, opacity: 0, scale: 0.9 },
      {
        y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: ctx.querySelector(".about-tags"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelectorAll(".timeline-item"),
      { y: 40, opacity: 0, x: -20 },
      {
        y: 0, opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".timeline-wrap"), start: "top 82%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelectorAll(".skill-bar-item"),
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".skills-wrap"), start: "top 82%", toggleActions: "play none none none" },
      }
    );

    ctx.querySelectorAll(".skill-bar-fill").forEach((bar) => {
      const pct = bar.parentElement.parentElement.style.getPropertyValue("--bar-pct");
      gsap.to(bar, {
        width: pct,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: bar, start: "top 88%", toggleActions: "play none none none" },
      });
    });

    gsap.fromTo(
      ctx.querySelectorAll(".stat-card"),
      { y: 50, opacity: 0, scale: 0.92 },
      {
        y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".stats-row"), start: "top 85%", toggleActions: "play none none none" },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="about" className="relative py-24 md:py-36 overflow-x-clip">
      <div
        className="about-glow absolute inset-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, rgba(234,88,12,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(234,88,12,0.04) 0%, transparent 40%), radial-gradient(circle at 50% 100%, rgba(26,18,8,0.5) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header + Globe */}
        <div className="about-header mb-16 md:mb-24 will-change-transform flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="lg:max-w-[55%]">
            <div className="about-label flex items-center gap-2.5 mb-5 opacity-0">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs font-medium tracking-wider uppercase text-white/70">About Me</span>
            </div>
            <h2 className="about-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white leading-tight opacity-0">
              Turning ideas into
              <br />
              <span className="text-orange-400">real-world products.</span>
            </h2>
            <p className="about-subheading mt-5 text-base md:text-lg text-white/40 max-w-xl opacity-0">
              Software engineer, AI builder, and relentless product thinker — I obsess over shipping things that matter.
            </p>
          </div>
          <div className="about-globe-wrap relative w-full lg:w-[40%] max-w-[360px] mx-auto lg:mx-0 opacity-0">
            <Suspense fallback={<div className="w-full min-h-[280px] md:min-h-[320px] rounded-full bg-white/5 animate-pulse" />}>
              <SpinningGlobe />
            </Suspense>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)" }} />
          </div>
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 mb-16 md:mb-24">
          {/* Left — Quote + Story */}
          <div className="about-left lg:col-span-7 space-y-6 will-change-transform">
            <GlowCard className="p-6 md:p-8" glowColor="rgba(249,115,22,0.45)" extraClass="about-quote opacity-0">
              <Quote size={28} className="text-orange-500/20 mb-3" />
              <p className="text-lg md:text-xl font-display font-medium text-white/90 leading-relaxed italic">
                "I don't just write code — I think about the full product lifecycle, from architecture to user experience."
              </p>
              <div className="flex items-center gap-3 mt-5">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-xs font-bold text-orange-400">AK</div>
                <div>
                  <p className="text-sm font-semibold text-white/80">Ankush Kumar</p>
                  <p className="text-xs text-white/35">Software Engineer & AI Builder</p>
                </div>
              </div>
            </GlowCard>

            <GlowCard className="p-6 md:p-8" glowColor="rgba(251,146,60,0.4)" extraClass="about-story" tiltStrength={5}>
              <div className="space-y-5">
                <p className="about-para text-white/70 text-base md:text-lg leading-relaxed opacity-0">
                  Hey, I'm <span className="text-white font-semibold">Ankush Kumar</span> —
                  a Software Engineer and AI enthusiast currently pursuing my MCA at the
                  <span className="text-orange-400/90"> National Institute of Technology Karnataka</span>.
                  I thrive at the intersection of engineering and artificial intelligence,
                  building products that are not just technically sound but genuinely useful.
                </p>
                <p className="about-para text-white/50 text-sm md:text-base leading-relaxed opacity-0">
                  My journey started with a deep curiosity about how software shapes the world
                  around us. Over the years, that curiosity evolved into a passion for building
                  end-to-end solutions — from designing clean APIs and scalable backends to
                  training machine learning models and shipping polished user interfaces.
                </p>
                <p className="about-para text-white/50 text-sm md:text-base leading-relaxed opacity-0">
                  I've competed in national-level hackathons, built AI-powered tools from
                  scratch, and collaborated across cross-functional teams to bring ideas from
                  whiteboard to production. Whether it's a data pipeline, a recommendation
                  engine, or a full-stack web app — I approach every project with the mindset
                  of creating real impact.
                </p>
                <div className="about-tags flex flex-wrap gap-3 pt-2">
                  {[
                    { icon: GraduationCap, text: "MCA @ NIT Karnataka" },
                    { icon: Briefcase, text: "Open to Opportunities" },
                    { icon: MapPin, text: "India" },
                  ].map(({ icon: TagIcon, text }) => (
                    <span key={text} className="about-tag inline-flex items-center gap-2 text-xs text-white/50 bg-white/5 border border-white/10 rounded-full px-4 py-2 opacity-0 hover:border-orange-500/20 hover:text-white/70 transition-all duration-300 cursor-default">
                      <TagIcon size={14} className="text-orange-500/70" />
                      {text}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Right — Timeline + Skills */}
          <div className="about-right lg:col-span-5 space-y-6 will-change-transform">
            <GlowCard className="p-6 md:p-8" glowColor="rgba(59,130,246,0.4)" extraClass="timeline-wrap" tiltStrength={6}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-medium tracking-wider uppercase text-white/40">My Journey</h3>
                <ChevronRight size={14} className="text-white/20" />
              </div>
              {TIMELINE.map((item, i) => (
                <TimelineItem key={item.year} {...item} index={i} activeIndex={activeTimeline} onHover={setActiveTimeline} />
              ))}
            </GlowCard>

            <GlowCard className="p-6 md:p-8" glowColor="rgba(245,158,11,0.4)" extraClass="skills-wrap" tiltStrength={6}>
              <h3 className="text-sm font-medium tracking-wider uppercase text-white/40 mb-5">What I Do</h3>
              <div className="space-y-5">
                {SKILLS.map((skill) => (
                  <SkillBar key={skill.label} {...skill} />
                ))}
              </div>
            </GlowCard>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 will-change-transform">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
