import React, { useEffect, useState } from 'react';

const CATEGORY_META = {
  formatting:       { label: 'Formatting',       icon: '▦', desc: 'Layout & structure' },
  keywords:         { label: 'Keywords',          icon: '⌖', desc: 'Industry relevance' },
  experience:       { label: 'Experience',        icon: '◈', desc: 'Work history depth' },
  skills:           { label: 'Skills',            icon: '◉', desc: 'Technical coverage' },
  contact_info:     { label: 'Contact Info',      icon: '◎', desc: 'Reachability' },
  ats_compatibility:{ label: 'ATS Compatibility', icon: '⊞', desc: 'Machine readability' },
};

function getBarColor(score) {
  if (score >= 80) return '#6EE7B7';
  if (score >= 65) return '#34D399';
  if (score >= 50) return '#FCD34D';
  if (score >= 35) return '#FB923C';
  return '#F87171';
}

function CategoryBar({ categoryKey, score, index }) {
  const [width, setWidth] = useState(0);
  const meta = CATEGORY_META[categoryKey] || { label: categoryKey, icon: '◦', desc: '' };
  const color = getBarColor(score);

  useEffect(() => {
    const t = setTimeout(() => setWidth(score), 200 + index * 80);
    return () => clearTimeout(t);
  }, [score, index]);

  return (
    <div
      className="glass rounded-xl p-4 animate-fade-up"
      style={{ animationDelay: `${0.1 + index * 0.07}s` }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-lg text-slate-400">{meta.icon}</span>
          <div>
            <p className="text-sm font-semibold text-white">{meta.label}</p>
            <p className="text-xs text-slate-600">{meta.desc}</p>
          </div>
        </div>
        <span
          className="text-lg font-bold font-mono"
          style={{ color, fontFamily: 'JetBrains Mono, monospace' }}
        >
          {score}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 8px ${color}50`,
            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        />
      </div>
    </div>
  );
}

export default function CategoryScores({ scores }) {
  if (!scores) return null;

  return (
    <div>
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
        Category Breakdown
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Object.entries(scores).map(([key, value], i) => (
          <CategoryBar key={key} categoryKey={key} score={value} index={i} />
        ))}
      </div>
    </div>
  );
}
