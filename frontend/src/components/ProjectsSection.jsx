import { useRef, useState, useCallback } from "react";
import { ExternalLink, Github, FileText, ChevronRight, Sparkles, Zap, Target, ArrowUpRight, BarChart3, Brain, Server, Users } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "TradeWave",
    tagline: "Algorithmic Trading Backtesting Platform",
    status: "Hackathon Winner",
    statusColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    accent: "#10b981",
    event: "Hackaverse 5.0 Hackathon by NITK · Jan 2025",
    subtitle: "A no-code platform for backtesting algorithmic trading strategies with a visual interface for defining rules and indicators.",
    highlights: [
      "Built a visual interface for defining trading rules and indicators without writing code",
      "Enabled 100+ strategy simulations with visual performance metrics, reducing manual effort by 60%",
      "Implemented automated backtesting with trade visualizations and interactive charts",
      "Integrated an AI chatbot for natural language strategy analysis",
    ],
    metrics: [
      { label: "Strategies", value: "100+", icon: BarChart3 },
      { label: "Effort Saved", value: "60%", icon: Zap },
    ],
    techStack: ["Python", "React", "Flask", "Generative AI"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    liveUrl: null,
    githubUrl: "#",
    caseStudyUrl: null,
  },
  {
    title: "InsightLink",
    tagline: "AI-powered Knowledge Graph",
    status: "Hackathon Project",
    statusColor: "bg-violet-500/15 text-violet-400 border-violet-500/20",
    accent: "#8b5cf6",
    event: "24 Hour Hackathon by Wells Fargo · Oct 2024",
    subtitle: "An app that converts user-uploaded text or PDF files into a dynamic knowledge graph for improved knowledge organization, visualization, and efficient information retrieval.",
    highlights: [
      "Converts text and PDF files into dynamic, interactive knowledge graphs",
      "Allows users to add or remove documents for continuous graph refinement",
      "Utilized Firebase for real-time storage of graph nodes and relationships",
      "Supports seamless data updates with live graph visualization",
    ],
    metrics: [
      { label: "Input Types", value: "PDF + Text", icon: Brain },
      { label: "Storage", value: "Real-time", icon: Zap },
    ],
    techStack: ["Python", "React", "Generative AI", "LangChain", "Firebase"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    liveUrl: null,
    githubUrl: "#",
    caseStudyUrl: null,
  },
  {
    title: "Service Ticket Classification",
    tagline: "Enterprise IT Ticket Classifier",
    status: "Completed",
    statusColor: "bg-orange-500/15 text-orange-400 border-orange-500/20",
    accent: "#f97316",
    event: "Automated System for Enterprise IT",
    subtitle: "A deep learning system to automatically classify 47K+ IT service tickets into 8 categories, reducing manual triage effort significantly.",
    highlights: [
      "Classified 47K+ IT service tickets into 8 categories automatically",
      "Preprocessed text using tokenization, vocabulary building, and class balancing",
      "Implemented RNN, LSTM, GRU, and Transformer models",
      "Achieved high accuracy and F1-scores across imbalanced classes",
    ],
    metrics: [
      { label: "Tickets", value: "47K+", icon: Target },
      { label: "Categories", value: "8", icon: BarChart3 },
    ],
    techStack: ["Python", "RNN", "LSTM", "Transformer"],
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    liveUrl: null,
    githubUrl: "#",
    caseStudyUrl: null,
  },
  {
    title: "NITK Hostel Management Portal",
    tagline: "Full Stack Web Portal",
    status: "In Production",
    statusColor: "bg-sky-500/15 text-sky-400 border-sky-500/20",
    accent: "#0ea5e9",
    event: "NITK, Surathkal · Full Stack Developer",
    subtitle: "A production-ready full-stack web portal for NITK students to access hostel information, announcements, and events with an admin panel for staff management.",
    highlights: [
      "Developed and deployed a production-ready portal for NITK students",
      "Built RESTful APIs using Node.js and Express with MongoDB",
      "Created a responsive React frontend with real-time updates",
      "Built an admin panel for hostel staff to manage announcements, events, and queries",
    ],
    metrics: [
      { label: "Status", value: "Live", icon: Server },
      { label: "Users", value: "Students", icon: Users },
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
    liveUrl: null,
    githubUrl: "#",
    caseStudyUrl: null,
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const isEven = index % 2 === 0;

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
  }, []);

  useGSAP(() => {
    const el = cardRef.current;

    gsap.fromTo(
      el,
      { y: 100, opacity: 0, scale: 0.95 },
      {
        y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      el.querySelector(".project-image-wrapper"),
      { clipPath: isEven ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" },
      {
        clipPath: "inset(0 0% 0 0%)", duration: 1.2, ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      el.querySelector(".project-image"),
      { scale: 1.3 },
      {
        scale: 1, duration: 1.4, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      el.querySelectorAll(".project-detail"),
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      el.querySelector(".project-number"),
      { x: -30, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
      }
    );
  }, { scope: cardRef });

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      className="proj-card group relative rounded-3xl overflow-hidden opacity-0 will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Animated gradient border */}
      <div className="absolute inset-0 rounded-3xl proj-border-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ "--glow-color": project.accent + "40" }} />
      <div className="absolute inset-px rounded-3xl bg-[#1e160d] z-1" />

      {/* Spotlight follow cursor */}
      {isHovering && (
        <div
          className="absolute z-2 pointer-events-none rounded-full transition-opacity duration-300"
          style={{
            width: 400,
            height: 400,
            left: mousePos.x - 200,
            top: mousePos.y - 200,
            background: `radial-gradient(circle, ${project.accent}08 0%, transparent 70%)`,
          }}
        />
      )}

      <div className={`relative z-3 flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
        {/* Project number */}
        <div className="project-number absolute top-4 left-5 lg:top-6 lg:left-6 z-10 opacity-0">
          <span
            className="text-5xl md:text-6xl font-display font-black leading-none select-none"
            style={{ color: project.accent + "12", WebkitTextStroke: `1px ${project.accent}30` }}
          >
            0{index + 1}
          </span>
        </div>

        {/* Image side */}
        <div className="lg:w-[45%] relative overflow-hidden">
          <div className="project-image-wrapper h-56 lg:h-full min-h-[280px]">
            <div className="project-image h-full w-full will-change-transform">
              <img
                ref={imageRef}
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Image overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: isEven
                    ? `linear-gradient(to right, transparent 40%, #1e160d 100%)`
                    : `linear-gradient(to left, transparent 40%, #1e160d 100%)`,
                }}
              />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #1e160d 0%, transparent 50%)` }} />
            </div>
          </div>

          {/* Floating metrics on image */}
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 z-10">
            {project.metrics.map((metric, i) => (
              <div
                key={metric.label}
                className="project-detail proj-metric-card flex items-center gap-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-lg px-3 py-2 opacity-0"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="p-1 rounded-md" style={{ backgroundColor: project.accent + "20" }}>
                  <metric.icon size={12} style={{ color: project.accent }} />
                </div>
                <div>
                  <div className="text-white font-display font-bold text-xs leading-none">{metric.value}</div>
                  <div className="text-white/40 text-[9px] mt-0.5">{metric.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content side */}
        <div className="lg:w-[55%] p-6 md:p-8 lg:p-9 flex flex-col justify-center relative">
          {/* Status + Event */}
          <div className="project-detail opacity-0 mb-3 flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border ${project.statusColor}`}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: project.accent }} />
              {project.status}
            </span>
            <span className="text-[10px] text-white/30 font-medium tracking-wide">{project.event}</span>
          </div>

          {/* Title + Tagline */}
          <h3 className="project-detail text-xl md:text-2xl lg:text-3xl font-display font-bold text-white leading-tight mb-1 opacity-0">
            {project.title}
          </h3>
          <p className="project-detail text-[11px] md:text-xs font-medium mb-3 opacity-0" style={{ color: project.accent + "bb" }}>
            {project.tagline}
          </p>

          {/* Accent line */}
          <div className="project-detail opacity-0 mb-3">
            <div className="h-[2px] w-12 rounded-full" style={{ background: `linear-gradient(to right, ${project.accent}, transparent)` }} />
          </div>

          {/* Subtitle */}
          <p className="project-detail text-xs text-white/50 leading-relaxed mb-4 opacity-0">
            {project.subtitle}
          </p>

          {/* Expandable highlights */}
          <div className="project-detail opacity-0 mb-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="group/btn flex items-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-300"
              style={{ color: project.accent }}
            >
              <Sparkles size={14} />
              {isExpanded ? "Hide Highlights" : "Key Highlights"}
              <ChevronRight
                size={14}
                className="transition-transform duration-300"
                style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}
              />
            </button>

            <div
              className="overflow-hidden transition-all duration-500 ease-out"
              style={{ maxHeight: isExpanded ? 500 : 0, opacity: isExpanded ? 1 : 0 }}
            >
              <ul className="pt-3 space-y-2">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[11px] text-white/45 leading-relaxed">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: project.accent + "80" }}
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="project-detail opacity-0 mb-5">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={tech}
                  className="proj-tech-pill text-[10px] font-medium text-white/60 bg-white/4 border border-white/6 rounded-full px-3 py-1 hover:border-white/20 hover:text-white/90 hover:bg-white/8 transition-all duration-300 cursor-default"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="project-detail flex flex-wrap items-center gap-3 opacity-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="proj-cta-primary group/cta inline-flex items-center gap-2 text-white text-[11px] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${project.accent}, ${project.accent}cc)`,
                  boxShadow: `0 4px 20px ${project.accent}30`,
                }}
              >
                <ExternalLink size={14} />
                Live Demo
                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/20 text-white/80 hover:text-white text-[11px] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105"
              >
                <Github size={14} />
                Source Code
              </a>
            )}
            {project.caseStudyUrl && (
              <a
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-2 border border-white/8 hover:border-white/20 text-white/50 hover:text-white text-[11px] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105"
              >
                <FileText size={14} />
                Case Study
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom shimmer on hover */}
      <div className="proj-card-shimmer absolute inset-0 z-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

function ProjectNav({ total, activeIndex }) {
  return (
    <div className="hidden lg:flex flex-col items-center gap-3 fixed right-8 top-1/2 -translate-y-1/2 z-50">
      {Array.from({ length: total }).map((_, i) => (
        <a
          key={i}
          href={`#project-${i}`}
          className="group/nav relative flex items-center justify-center"
        >
          <span
            className="w-2.5 h-2.5 rounded-full border border-white/20 transition-all duration-300"
            style={{
              backgroundColor: i === activeIndex ? PROJECTS[i].accent : "transparent",
              borderColor: i === activeIndex ? PROJECTS[i].accent : undefined,
              boxShadow: i === activeIndex ? `0 0 12px ${PROJECTS[i].accent}50` : "none",
              transform: i === activeIndex ? "scale(1.3)" : "scale(1)",
            }}
          />
          <span className="absolute right-8 bg-black/80 backdrop-blur-sm text-white text-[10px] font-medium px-3 py-1 rounded-lg opacity-0 group-hover/nav:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            {PROJECTS[i].title}
          </span>
        </a>
      ))}
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(0);

  useGSAP(() => {
    const ctx = sectionRef.current;

    const scrubDefaults = {
      trigger: ctx,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    };

    gsap.to(ctx.querySelector(".projects-glow"), {
      y: -80,
      ease: "none",
      scrollTrigger: scrubDefaults,
    });

    gsap.fromTo(
      ctx.querySelector(".projects-label"),
      { x: -50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".projects-label"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".projects-title"),
      { y: 50, opacity: 0, filter: "blur(10px)" },
      {
        y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".projects-title"), start: "top 85%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".projects-subtitle"),
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ctx.querySelector(".projects-subtitle"), start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.fromTo(
      ctx.querySelector(".projects-counter"),
      { scale: 0, opacity: 0 },
      {
        scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)",
        scrollTrigger: { trigger: ctx.querySelector(".projects-counter"), start: "top 88%", toggleActions: "play none none none" },
      }
    );

    gsap.to(ctx.querySelector(".projects-header"), {
      y: -30,
      ease: "none",
      scrollTrigger: { ...scrubDefaults, start: "top 80%", end: "40% top" },
    });

    PROJECTS.forEach((_, i) => {
      const card = ctx.querySelector(`#project-${i}`);
      if (card) {
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveProject(i),
          onEnterBack: () => setActiveProject(i),
        });
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 md:py-40 overflow-x-clip">
      {/* Background effects */}
      <div className="projects-glow absolute inset-0 will-change-transform" style={{
        background: "radial-gradient(ellipse 80% 50% at 60% 30%, rgba(234,88,12,0.06) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 20% 70%, rgba(59,130,246,0.03) 0%, transparent 40%)",
      }} />

      {/* Floating grid dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      <ProjectNav total={PROJECTS.length} activeIndex={activeProject} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section header */}
        <div className="projects-header mb-20 md:mb-28 will-change-transform">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <div className="projects-label flex items-center gap-3 mb-6 opacity-0">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 proj-header-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500/50 proj-header-dot" />
                  <span className="w-1 h-1 rounded-full bg-orange-500/25 proj-header-dot" />
                </span>
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-orange-400/80">
                  Selected Work
                </span>
                <span className="h-px w-12 bg-linear-to-r from-orange-500/50 to-transparent" />
              </div>

              <h2 className="projects-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-5 opacity-0">
                Featured{" "}
                <span className="proj-title-gradient">Projects</span>
              </h2>

              <p className="projects-subtitle text-white/40 text-sm md:text-base max-w-md leading-relaxed opacity-0">
                Each project is a story of identifying real problems, crafting elegant solutions, and delivering measurable impact.
              </p>
            </div>

            <div className="projects-counter flex items-center gap-4 opacity-0">
              <div className="text-right">
                <div className="text-5xl md:text-6xl font-display font-black text-white/6">
                  {String(PROJECTS.length).padStart(2, "0")}
                </div>
                <div className="text-[10px] font-bold tracking-widest uppercase text-white/30 -mt-1">
                  Projects
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project cards */}
        <div className="space-y-12 md:space-y-16">
          {PROJECTS.map((project, i) => (
            <div key={project.title} id={`project-${i}`}>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 md:mt-28 text-center">
          <div className="inline-flex flex-col items-center gap-4">
            <div className="h-16 w-px bg-linear-to-b from-transparent via-white/20 to-transparent" />
            <a
              href="#"
              className="group/more inline-flex items-center gap-3 text-sm font-semibold text-white/50 hover:text-white transition-all duration-300"
            >
              View All Projects
              <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 group-hover/more:border-orange-500/50 group-hover/more:bg-orange-500/10 transition-all duration-300">
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
