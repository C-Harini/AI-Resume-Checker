import React from 'react';
import ScoreGauge from '../components/ScoreGauge';
import CategoryScores from '../components/CategoryScores';
import SuggestionsList from '../components/SuggestionsList';

export default function Dashboard({ result, onReset }) {
  const isFallback = result.fallback === true;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-up">

      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Analysis Complete</h2>
          <p className="text-sm text-slate-500 mt-1 font-mono truncate max-w-xs">
            {result.filename}
          </p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm text-slate-300 hover:text-white hover:border-white/20 transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          New Resume
        </button>
      </div>

      {/* Fallback notice */}
      {/* {isFallback && (
        <div className="flex items-start gap-3 px-4 py-3 rounded-xl border border-warn/20 bg-warn/5 animate-fade-up">
          <svg className="w-5 h-5 text-warn flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-warn">AI analysis unavailable — using intelligent fallback scoring</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Results are based on rule-based analysis. Add an OpenAI key for AI-powered insights.
            </p>
          </div>
        </div>
      )} */}

      {/* Score + Categories row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Gauge */}
        <div className="lg:col-span-2 glass rounded-2xl p-8 flex items-center justify-center shadow-card">
          <ScoreGauge score={result.score} />
        </div>

        {/* Category scores */}
        <div className="lg:col-span-3 glass rounded-2xl p-6 shadow-card">
          <CategoryScores scores={result.category_scores} />
        </div>
      </div>

      {/* Suggestions */}
      <div className="glass rounded-2xl p-6 shadow-card">
        <SuggestionsList suggestions={result.suggestions} />
      </div>

      {/* Footer note */}
      <p className="text-center text-xs text-slate-700 pb-8">
        Scores are estimates. Tailor your resume to each job listing for best results.
      </p>
    </div>
  );
}
