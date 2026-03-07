/**
 * seedAnalyzer.js
 * Rule-based resume scoring used when OpenAI API is unavailable.
 * Returns the same JSON structure as the AI response.
 */

function analyzeWithSeed(resumeText) {
  const text = resumeText.toLowerCase();

  // ── Detection helpers ──────────────────────────────────────────────────────
  const hasEmail       = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/.test(text);
  const hasPhone       = /(\+?\d[\d\s\-().]{7,}\d)/.test(text);
  const hasLinkedIn    = /linkedin/.test(text);
  const hasSkills      = /skills|technologies|proficiencies|tech stack/.test(text);
  const hasExperience  = /experience|work history|employment|professional background/.test(text);
  const hasEducation   = /education|degree|university|college|bachelor|master|phd/.test(text);
  const hasSummary     = /summary|objective|profile|about me/.test(text);
  const hasBullets     = /[•\-\*]/.test(resumeText);
  const hasQuantified  = /\d+%|\d+ years?|\$[\d,]+|\d+[km]\+?/i.test(resumeText);
  const hasActionVerbs = /led|built|designed|improved|increased|managed|developed|created|delivered|optimized/i.test(text);
  const wordCount      = resumeText.split(/\s+/).length;

  // ── Category scoring ───────────────────────────────────────────────────────
  let formatting      = 60;
  let keywords        = 55;
  let experience      = 50;
  let skills          = 50;
  let contact_info    = 50;
  let ats_compat      = 60;

  // Contact info
  if (hasEmail)    { contact_info += 25; ats_compat += 5; }
  if (hasPhone)    { contact_info += 15; }
  if (hasLinkedIn) { contact_info += 10; }

  // Skills
  if (hasSkills)     { skills += 30; keywords += 15; ats_compat += 10; }

  // Experience
  if (hasExperience)  { experience += 25; ats_compat += 10; }
  if (hasQuantified)  { experience += 15; keywords += 10; }
  if (hasActionVerbs) { experience += 10; keywords += 5; }

  // Formatting
  if (hasBullets)    { formatting += 15; ats_compat += 5; }
  if (hasSummary)    { formatting += 10; }
  if (wordCount > 200 && wordCount < 800) { formatting += 10; }

  // Education
  if (hasEducation)  { ats_compat += 5; }

  // Cap all scores at 100
  const cap = (n) => Math.min(n, 100);
  formatting   = cap(formatting);
  keywords     = cap(keywords);
  experience   = cap(experience);
  skills       = cap(skills);
  contact_info = cap(contact_info);
  ats_compat   = cap(ats_compat);

  // ── Overall score (weighted average) ──────────────────────────────────────
  const score = Math.round(
    formatting   * 0.15 +
    keywords     * 0.20 +
    experience   * 0.25 +
    skills       * 0.20 +
    contact_info * 0.10 +
    ats_compat   * 0.10
  );

  // ── Build suggestions list ─────────────────────────────────────────────────
  const suggestions = [];

  if (!hasEmail) {
    suggestions.push({
      category: 'Contact Info',
      issue: 'No email address detected.',
      recommendation: 'Add a professional email address at the top of your resume.',
    });
  }

  if (!hasPhone) {
    suggestions.push({
      category: 'Contact Info',
      issue: 'No phone number detected.',
      recommendation: 'Include a phone number so recruiters can reach you quickly.',
    });
  }

  if (!hasLinkedIn) {
    suggestions.push({
      category: 'Contact Info',
      issue: 'No LinkedIn profile link found.',
      recommendation: 'Add your LinkedIn URL to improve credibility and ATS matching.',
    });
  }

  if (!hasSkills) {
    suggestions.push({
      category: 'Skills',
      issue: 'No dedicated skills section detected.',
      recommendation: 'Add a clearly labeled "Skills" or "Technical Skills" section with relevant keywords.',
    });
  }

  if (!hasExperience) {
    suggestions.push({
      category: 'Experience',
      issue: 'Work experience section is missing or unclear.',
      recommendation: 'Include a clearly labeled "Experience" or "Work History" section with job titles and dates.',
    });
  }

  if (!hasQuantified) {
    suggestions.push({
      category: 'Experience',
      issue: 'No quantified achievements found.',
      recommendation: 'Add metrics to your accomplishments (e.g., "Increased sales by 30%", "Managed a team of 8").',
    });
  }

  if (!hasActionVerbs) {
    suggestions.push({
      category: 'Keywords',
      issue: 'Weak action verbs in experience bullets.',
      recommendation: 'Start bullet points with strong action verbs: Led, Built, Designed, Delivered, Optimized.',
    });
  }

  if (!hasBullets) {
    suggestions.push({
      category: 'Formatting',
      issue: 'No bullet points detected.',
      recommendation: 'Use bullet points for experience descriptions to improve readability and ATS parsing.',
    });
  }

  if (!hasSummary) {
    suggestions.push({
      category: 'Formatting',
      issue: 'No professional summary found.',
      recommendation: 'Add a 2–3 sentence summary at the top tailored to the roles you are targeting.',
    });
  }

  if (!hasEducation) {
    suggestions.push({
      category: 'Keywords',
      issue: 'Education section not detected.',
      recommendation: 'Include an Education section listing your degree, institution, and graduation year.',
    });
  }

  if (wordCount < 150) {
    suggestions.push({
      category: 'Formatting',
      issue: 'Resume appears too short.',
      recommendation: 'Aim for at least 400–600 words. Expand your experience and skills sections.',
    });
  }

  if (wordCount > 900) {
    suggestions.push({
      category: 'Formatting',
      issue: 'Resume may be too long.',
      recommendation: 'Keep your resume to 1–2 pages. Remove outdated roles and condense bullet points.',
    });
  }

  // If everything looks great, add a positive note
  if (suggestions.length === 0) {
    suggestions.push({
      category: 'General',
      issue: 'Resume looks comprehensive.',
      recommendation: 'Tailor keywords to each specific job posting for maximum ATS score.',
    });
  }

  return {
    score,
    category_scores: {
      formatting,
      keywords,
      experience,
      skills,
      contact_info,
      ats_compatibility: ats_compat,
    },
    suggestions,
    fallback: true,
  };
}

module.exports = { analyzeWithSeed };
