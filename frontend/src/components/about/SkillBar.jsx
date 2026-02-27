export default function SkillBar({ icon: Icon, label, color, pct }) {
  return (
    <div className="skill-bar-item group opacity-0" style={{ "--bar-pct": `${pct}%` }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-orange-500/15 transition-colors duration-300">
            <Icon size={16} className={color} />
          </div>
          <span className="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">
            {label}
          </span>
        </div>
        <span className="text-xs font-mono text-white/30 group-hover:text-white/60 transition-colors">
          {pct}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="skill-bar-fill h-full rounded-full bg-linear-to-r from-orange-500 to-amber-400"
          style={{ width: 0 }}
        />
      </div>
    </div>
  );
}
