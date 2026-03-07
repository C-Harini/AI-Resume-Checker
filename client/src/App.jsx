import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import Loader from './components/Loader';
import Dashboard from './pages/Dashboard';
import { analyzeResume } from './api';

export default function App() {
  const [state, setState] = useState('upload'); // upload | loading | results | error
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loaderStage, setLoaderStage] = useState(0);

  const handleUpload = async (file) => {
    setState('loading');
    setLoaderStage(0);

    // Simulate progressive loading stages
    const stageTimers = [
      setTimeout(() => setLoaderStage(1), 800),
      setTimeout(() => setLoaderStage(2), 2000),
      setTimeout(() => setLoaderStage(3), 5000),
    ];

    try {
      const data = await analyzeResume(file, (pct) => {
        if (pct === 100) setLoaderStage(1);
      });

      stageTimers.forEach(clearTimeout);

      if (!data.success) {
        throw new Error(data.error || 'Analysis failed');
      }

      setResult(data);
      setState('results');
    } catch (err) {
      stageTimers.forEach(clearTimeout);
      const msg =
        err?.response?.data?.error ||
        err.message ||
        'Something went wrong. Please try again.';
      setErrorMsg(msg);
      setState('error');
    }
  };

  const handleReset = () => {
    setState('upload');
    setResult(null);
    setErrorMsg('');
    setLoaderStage(0);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      {/* Main layout */}
      <div className="relative z-10 px-4 py-12">

        {/* Top nav */}
        <nav className="flex items-center justify-between max-w-4xl mx-auto mb-16">
          <button onClick={handleReset} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-bold text-white tracking-tight group-hover:text-primary transition-colors">
              ResumeAI
            </span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-slow" />
            AI-Powered
          </div>
        </nav>

        {/* Upload state */}
        {state === 'upload' && (
          <div className="max-w-2xl mx-auto animate-fade-up">
            {/* Hero */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-slate-400 mb-6 border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Instant ATS Analysis
              </div>
              <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
                Get Your Resume<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  AI-Scored
                </span>
              </h1>
              <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
                Upload your PDF and get an instant ATS compatibility score with actionable improvements.
              </p>
            </div>

            <UploadForm onUpload={handleUpload} loading={false} />

            {/* Features row */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { icon: '⚡', label: 'Instant Results', desc: 'Analysis in seconds' },
                { icon: '🎯', label: 'ATS Score',       desc: '6-category scoring' },
                { icon: '🔒', label: 'Private',          desc: 'Never stored' },
              ].map((f) => (
                <div key={f.label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <p className="text-xs font-semibold text-white">{f.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading state */}
        {state === 'loading' && (
          <div className="max-w-2xl mx-auto">
            <Loader stage={loaderStage} />
          </div>
        )}

        {/* Results state */}
        {state === 'results' && result && (
          <Dashboard result={result} onReset={handleReset} />
        )}

        {/* Error state */}
        {state === 'error' && (
          <div className="max-w-lg mx-auto text-center animate-fade-up">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-danger/10 border border-danger/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
            <p className="text-slate-400 text-sm mb-6">{errorMsg}</p>
            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl bg-primary text-slate-900 font-semibold hover:bg-primary-dim transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
