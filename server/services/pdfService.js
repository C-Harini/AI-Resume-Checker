const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');

/**
 * Extract text from a PDF buffer.
 * Falls back to sample resume seed if extraction fails or yields empty text.
 */
async function extractTextFromPDF(buffer) {
  try {
    const data = await pdfParse(buffer);
    const text = data.text?.trim();

    if (!text || text.length < 50) {
      console.warn('PDF text too short, loading seed resume...');
      return loadSeedResume();
    }

    return { text, usedSeed: false };
  } catch (err) {
    console.error('PDF parse error:', err.message);
    return loadSeedResume();
  }
}

/**
 * Load the sample seed resume JSON as fallback text.
 */
function loadSeedResume() {
  const seedPath = path.join(__dirname, '../../seed/sampleResume.json');
  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));
  return { text: seed.text, usedSeed: true };
}

module.exports = { extractTextFromPDF };
