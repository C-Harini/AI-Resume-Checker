import React, { useState, useRef, useCallback } from 'react';

export default function UploadForm({ onUpload, loading }) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const validateFile = (file) => {
    if (!file) return 'No file selected.';
    if (file.type !== 'application/pdf') return 'Only PDF files are supported.';
    if (file.size > 5 * 1024 * 1024) return 'File must be under 5MB.';
    return null;
  };

  const handleFile = useCallback((file) => {
    const err = validateFile(file);
    if (err) { setError(err); setSelectedFile(null); return; }
    setError('');
    setSelectedFile(file);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onDragLeave = () => setDragOver(false);

  const onInputChange = (e) => handleFile(e.target.files[0]);

  const handleSubmit = () => {
    if (!selectedFile) { setError('Please select a PDF resume.'); return; }
    onUpload(selectedFile);
  };

  const formatSize = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={() => !loading && inputRef.current?.click()}
        className={`
          relative rounded-2xl border-2 border-dashed cursor-pointer
          transition-all duration-300 p-12 text-center
          ${dragOver
            ? 'border-primary bg-primary/5 shadow-glow scale-[1.01]'
            : selectedFile
            ? 'border-accent/50 bg-accent/5'
            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
          }
          ${loading ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={onInputChange}
          disabled={loading}
        />

        {selectedFile ? (
          <div className="animate-fade-up">
            {/* File icon */}
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center">
              <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="font-semibold text-white text-lg mb-1">{selectedFile.name}</p>
            <p className="text-sm text-slate-400">{formatSize(selectedFile.size)} · PDF</p>
            <p className="text-xs text-slate-500 mt-3">Click to change file</p>
          </div>
        ) : (
          <div>
            {/* Upload icon */}
            <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              dragOver ? 'bg-primary/20 border border-primary/40' : 'bg-white/5 border border-white/10'
            }`}>
              <svg className={`w-8 h-8 transition-colors duration-300 ${dragOver ? 'text-primary' : 'text-slate-400'}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-white mb-2">
              {dragOver ? 'Drop it here!' : 'Drop your resume here'}
            </p>
            <p className="text-sm text-slate-400 mb-1">or <span className="text-primary underline underline-offset-2">browse files</span></p>
            <p className="text-xs text-slate-600 mt-3">PDF only · Max 5MB</p>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm text-danger animate-fade-up">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      {/* Analyze button */}
      <button
        onClick={handleSubmit}
        disabled={!selectedFile || loading}
        className={`
          mt-6 w-full py-4 rounded-xl font-semibold text-base transition-all duration-300
          ${selectedFile && !loading
            ? 'bg-primary text-slate-900 hover:bg-primary-dim shadow-glow hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]'
            : 'bg-white/5 text-slate-600 cursor-not-allowed'
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Analyzing…
          </span>
        ) : 'Analyze Resume →'}
      </button>
    </div>
  );
}
