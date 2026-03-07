import React from 'react';

export default function Loader({ stage }) {
  const stages = [
    { label: 'Uploading resume…',       icon: '⬆' },
    { label: 'Extracting text…',         icon: '📄' },
    { label: 'Running AI analysis…',     icon: '🧠' },
    { label: 'Generating insights…',     icon: '✨' },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
      {/* Spinner ring */}
      <div className="relative w-24 h-24 mb-8">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          <circle
            cx="48" cy="48" r="40"
            fill="none"
            stroke="url(#loaderGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="251"
            strokeDashoffset="180"
            style={{ animation: 'spin 1.4s linear infinite' }}
          />
          <defs>
            <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-2xl">
          {stages[stage]?.icon ?? '⚡'}
        </div>
      </div>

      <p className="text-lg font-medium text-white mb-2">
        {stages[stage]?.label ?? 'Processing…'}
      </p>
      <p className="text-sm text-slate-500">This may take a few seconds</p>

      {/* Stage dots */}
      <div className="flex gap-2 mt-6">
        {stages.map((s, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i <= stage
                ? 'w-6 bg-primary'
                : 'w-1.5 bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
