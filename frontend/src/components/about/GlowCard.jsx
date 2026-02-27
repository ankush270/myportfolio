import { useRef, useCallback } from "react";

export default function GlowCard({ children, className = "", glowColor = "rgba(249,115,22,0.5)", tiltStrength = 8, extraClass = "" }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -tiltStrength;
    const rotateY = ((x - centerX) / centerX) * tiltStrength;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  }, [tiltStrength]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  }, []);

  return (
    <div
      ref={cardRef}
      className={`glow-card group relative rounded-2xl overflow-hidden ${extraClass}`}
      style={{ transformStyle: "preserve-3d", transition: "transform 0.45s cubic-bezier(0.03, 0.98, 0.52, 0.99)" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute inset-0 rounded-2xl stat-border-glow" style={{ "--glow-color": glowColor }} />

      <div className={`relative m-px rounded-2xl bg-[#1a1208] h-full ${className}`}>
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(350px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor.replace(/[\d.]+\)$/, "0.06)")}, transparent 70%)`,
          }}
        />

        <div className="stat-shimmer absolute inset-0 rounded-2xl pointer-events-none" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="stat-particle absolute rounded-full"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${8 + Math.random() * 84}%`,
                bottom: "-4px",
                background: glowColor,
                animationDelay: `${i * 0.6}s`,
                animationDuration: `${2.5 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
