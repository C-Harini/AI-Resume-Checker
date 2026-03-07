const OpenAI = require('openai');
const { analyzeWithSeed } = require('./seedAnalyzer');

const SYSTEM_PROMPT = `You are an expert technical recruiter and ATS system. Analyze resumes professionally and return structured JSON scoring.

Evaluate the resume on:
- Formatting (layout, structure, readability, bullet points, length)
- Keywords (industry-relevant terms, job-specific language)
- Experience (job history, achievements, quantified results, action verbs)
- Skills (technical and soft skills coverage)
- Contact Info (email, phone, LinkedIn, location)
- ATS Compatibility (parsability, standard section headings, clean formatting)

Return ONLY valid JSON, no markdown, no explanation. Strict format:
{
  "score": <overall 0-100>,
  "category_scores": {
    "formatting": <0-100>,
    "keywords": <0-100>,
    "experience": <0-100>,
    "skills": <0-100>,
    "contact_info": <0-100>,
    "ats_compatibility": <0-100>
  },
  "suggestions": [
    {
      "category": "<category name>",
      "issue": "<specific problem found>",
      "recommendation": "<actionable improvement advice>"
    }
  ]
}
Provide 5-10 specific, actionable suggestions. Be specific to the resume content.`;

/**
 * Analyze resume text using OpenAI GPT.
 * Automatically falls back to seedAnalyzer on any failure.
 */
async function analyzeResume(resumeText) {
  // If no API key, skip straight to fallback
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your-openai-api-key-here') {
    console.warn('No valid OpenAI API key — using seed analyzer.');
    return { ...analyzeWithSeed(resumeText), fallback: true };
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Please analyze this resume and return the JSON scoring:\n\n${resumeText.slice(0, 6000)}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 1500,
    });

    const raw = response.choices[0]?.message?.content?.trim();
    if (!raw) throw new Error('Empty response from OpenAI');

    // Strip markdown code fences if present
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    // Validate expected shape
    if (typeof parsed.score !== 'number' || !parsed.category_scores || !Array.isArray(parsed.suggestions)) {
      throw new Error('Unexpected JSON shape from OpenAI');
    }

    return { ...parsed, fallback: false };
  } catch (err) {
    console.error('OpenAI failed, switching to seed analyzer:', err.message);
    return { ...analyzeWithSeed(resumeText), fallback: true };
  }
}

module.exports = { analyzeResume };
