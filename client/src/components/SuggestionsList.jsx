import React, { useState } from 'react';

const CATEGORY_COLORS = {
  'Formatting':       { bg: 'rgba(129,140,248,0.08)', border: 'rgba(129,140,248,0.25)', dot: '#818CF8' },
  'Keywords':         { bg: 'rgba(251,146,60,0.08)',  border: 'rgba(251,146,60,0.25)',  dot: '#FB923C' },
  'Experience':       { bg: 'rgba(110,231,183,0.08)', border: 'rgba(110,231,183,0.25)', dot: '#6EE7B7' },
  'Skills':           { bg: 'rgba(96,165,250,0.08)',  border: 'rgba(96,165,250,0.25)',  dot: '#60A5FA' },
  'Contact Info':     { bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.25)', dot: '#F87171' },
  'ATS Compatibility':{ bg: 'rgba(52,211,153,0.08)',  border: 'rgba(52,211,153,0.25)',  dot: '#34D399' },
  'General':          { bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)',  dot: '#94A3B8' },
};

function getColor(category) {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS['General'];
}

function SuggestionCard({ suggestion, index }) {
  const [expanded, setExpanded] = useState(false);
  const color = getColor(suggestion.category);

  return (
    <div
      className="rounded-xl border transition-all duration-300 cursor-pointer hover:scale-[1.005] animate-fade-up"
      style={{
        background: color.bg,
        borderColor: expanded ? color.dot + '50' : color.border,
        animationDelay: `${0.1 + index * 0.05}s`,
        opacity: 0,
      }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-4 flex items-start gap-4">
        {/* Dot indicator */}
        <div
          className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
          style={{ background: color.dot, boxShadow: `0 0 6px ${color.dot}` }}
        />

        <div className="flex-1 min-w-0">
          {/* Category tag */}
          <span
            className="inline-block text-xs font-semibold px-2 py-0.5 rounded-md mb-2"
            style={{ color: color.dot, background: color.dot + '18' }}
          >
            {suggestion.category}
          </span>

          {/* Issue */}
          <p className="text-sm font-medium text-white leading-relaxed">
            {suggestion.issue}
          </p>

          {/* Recommendation (expanded) */}
          {expanded && (
            <div className="mt-3 pt-3 border-t border-white/5 animate-fade-up">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">
                Recommendation
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {suggestion.recommendation}
              </p>
            </div>
          )}
        </div>

        {/* Expand chevron */}
        <svg
          className={`w-4 h-4 text-slate-600 flex-shrink-0 mt-1 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

export default function SuggestionsList({ suggestions }) {
  if (!suggestions?.length) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Improvement Suggestions
        </h2>
        <span className="text-xs text-slate-600 font-mono">
          {suggestions.length} item{suggestions.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-2">
        {suggestions.map((s, i) => (
          <SuggestionCard key={i} suggestion={s} index={i} />
        ))}
      </div>

      <p className="text-xs text-slate-600 mt-4 text-center">
        Click any suggestion to see the recommendation
      </p>
    </div>
  );
}
