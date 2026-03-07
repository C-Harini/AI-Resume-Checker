import React, { useEffect, useState } from 'react';

function getGrade(score) {
  if (score >= 90) return { label: 'Excellent', color: '#6EE7B7' };
  if (score >= 75) return { label: 'Good',      color: '#34D399' };
  if (score >= 60) return { label: 'Fair',       color: '#FCD34D' };
  if (score >= 45) return { label: 'Needs Work', color: '#FB923C' };
  return                   { label: 'Poor',       color: '#F87171' };
}

export default function ScoreGauge({ score }) {
  const [animated, setAnimated] = useState(0);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const grade = getGrade(score);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="flex flex-col items-center animate-fade-up">
      <div className="relative w-56 h-56">
        {/* Outer glow ring */}
        <div
          className="absolute inset-4 rounded-full blur-xl opacity-20 transition-all duration-1000"
          style={{ background: grade.color }}
        />

        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          {/* Track */}
          <circle cx="100" cy="100" r={radius}
            fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />

          {/* Progress arc */}
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke={grade.color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 0.5s ease' }}
            filter="url(#scoreGlow)"
          />

          {/* Tick marks */}
          {Array.from({ length: 20 }).map((_, i) => {
            const angle = (i / 20) * 360;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + (radius + 10) * Math.cos(rad);
            const y1 = 100 + (radius + 10) * Math.sin(rad);
            const x2 = 100 + (radius + 14) * Math.cos(rad);
            const y2 = 100 + (radius + 14) * Math.sin(rad);
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
            );
          })}

          <defs>
            <filter id="scoreGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-5xl font-bold tabular-nums transition-all duration-1000"
            style={{ color: grade.color, fontFamily: 'JetBrains Mono, monospace' }}
          >
            {Math.round(animated)}
          </span>
          <span className="text-xs text-slate-500 mt-1 tracking-widest uppercase">out of 100</span>
        </div>
      </div>

      {/* Grade badge */}
      <div
        className="mt-4 px-5 py-1.5 rounded-full text-sm font-semibold border"
        style={{
          color: grade.color,
          borderColor: `${grade.color}40`,
          background: `${grade.color}12`,
        }}
      >
        {grade.label}
      </div>

      <p className="mt-2 text-sm text-slate-500">ATS Compatibility Score</p>
    </div>
  );
}
