import { ACCENT_MAP } from "./aboutData";

export default function TimelineItem({ year, title, bullets, icon: Icon, accent, index, activeIndex, onHover }) {
  const c = ACCENT_MAP[accent];
  const isActive = index === activeIndex;

  return (
    <div
      className="timeline-item relative pl-10 pb-10 last:pb-0 opacity-0 cursor-pointer group"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="absolute left-[11px] top-6 bottom-0 w-px bg-white/6 group-last:hidden" />

      <div
        className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-2 transition-all duration-500 ${
          isActive
            ? `${c.dot} ${c.ring} shadow-lg ${c.glow} scale-110`
            : "bg-white/5 ring-white/10 scale-100"
        }`}
      >
        <Icon
          size={12}
          className={`transition-colors duration-300 ${isActive ? "text-white" : "text-white/30"}`}
        />
      </div>

      <div className={`transition-all duration-500 ${isActive ? "translate-x-2" : ""}`}>
        <span className={`text-[10px] font-mono font-semibold tracking-widest uppercase transition-colors duration-300 ${isActive ? c.text : "text-white/25"}`}>
          {year}
        </span>
        <h4 className={`text-base font-semibold mt-1 transition-colors duration-300 ${isActive ? "text-white" : "text-white/60"}`}>
          {title}
        </h4>
        <ul
          className={`mt-2 space-y-1.5 transition-all duration-500 overflow-hidden ${
            isActive ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {bullets.map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-white/50">
              <span className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${isActive ? c.dot : "bg-white/20"} transition-colors duration-300`} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
