const { extractTextFromPDF } = require('../services/pdfService');
const { analyzeResume } = require('../services/aiService');

/**
 * POST /api/analyze-resume
 * Accepts a PDF upload, extracts text, runs AI (or fallback) analysis,
 * and returns a structured scoring JSON.
 */
async function analyzeResumeHandler(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded. Please upload a PDF resume.' });
    }

    // Step 1: Extract text from PDF
    const { text, usedSeed: seedPDF } = await extractTextFromPDF(req.file.buffer);

    // Step 2: Analyze with AI (or fallback)
    const result = await analyzeResume(text);

    // Step 3: Return response
    return res.json({
      success: true,
      filename: req.file.originalname,
      usedSeedPDF: seedPDF,
      ...result,
    });
  } catch (err) {
    console.error('analyzeResumeHandler error:', err);
    return res.status(500).json({
      error: 'An unexpected error occurred. Please try again.',
      detail: err.message,
    });
  }
}

module.exports = { analyzeResumeHandler };
