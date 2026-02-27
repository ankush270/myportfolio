import { useRef, useState, useEffect, useCallback } from "react";

function useCountUp(target, duration = 2000, shouldAnimate = false) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || hasAnimated.current) return;
    hasAnimated.current = true;

    let start = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      if (current !== start) {
        start = current;
        setCount(current);
      }

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [shouldAnimate, target, duration]);

  return count;
}

export default function StatCard({ value, suffix, label, icon: Icon, color, gradient, glowColor, bgGlow }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const count = useCountUp(value, 1800, isVisible);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    setIsHovered(false);
    card.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  }, []);

  return (
    <div
      ref={cardRef}
      className="stat-card group relative text-center rounded-2xl opacity-0 overflow-hidden"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.4s cubic-bezier(0.03, 0.98, 0.52, 0.99)" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute inset-0 rounded-2xl stat-border-glow" style={{ "--glow-color": glowColor }} />

      <div className="relative m-px rounded-2xl bg-[#1a1208] p-6 md:p-8 h-full">
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(250px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${bgGlow}, transparent 70%)`,
          }}
        />

        <div className="stat-shimmer absolute inset-0 rounded-2xl pointer-events-none" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="stat-particle absolute rounded-full"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${10 + Math.random() * 80}%`,
                bottom: "-4px",
                background: glowColor,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${2.5 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="relative mx-auto mb-4 w-12 h-12">
            <div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 stat-icon-pulse"
              style={{ background: bgGlow, boxShadow: `0 0 20px ${bgGlow}` }}
            />
            <div className="relative w-full h-full rounded-xl bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-all duration-500">
              <Icon
                size={22}
                className={`${color} transition-all duration-500 group-hover:scale-125 group-hover:drop-shadow-lg`}
                style={isHovered ? { filter: `drop-shadow(0 0 8px ${glowColor})` } : {}}
              />
            </div>
          </div>

          <p className={`text-3xl md:text-4xl font-display font-bold text-white mb-1.5 transition-all duration-300 ${isHovered ? "scale-110" : ""}`}>
            <span className={`bg-linear-to-r ${gradient} bg-clip-text`} style={isHovered ? { WebkitTextFillColor: "transparent" } : {}}>
              {count}
            </span>
            <span className={`bg-linear-to-r ${gradient} bg-clip-text`} style={isHovered ? { WebkitTextFillColor: "transparent" } : {}}>
              {suffix}
            </span>
          </p>

          <div className="relative inline-block">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-white/35 group-hover:text-white/60 transition-colors duration-500">
              {label}
            </p>
            <span
              className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
              style={{ background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
