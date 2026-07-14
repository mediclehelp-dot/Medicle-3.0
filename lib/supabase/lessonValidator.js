/**
 * Safe parser that guarantees a valid JSON object or null.
 * @param {any} input - Value to parse.
 * @returns {object|null}
 */
export function safeParseJson(input) {
  if (!input) return null;
  if (typeof input === 'object') return input;
  try {
    return JSON.parse(input);
  } catch (e) {
    console.error('[safeParseJson] Error parsing JSON string:', e);
    return null;
  }
}

/**
 * Normalizes a lesson object to prevent null pointer exceptions in client views.
 * @param {object} rawLesson - The database lesson record.
 * @returns {object} Normalized lesson record.
 */
export function normalizeLesson(rawLesson) {
  if (!rawLesson) return null;

  const rawJson = safeParseJson(rawLesson.lesson_json) || {};

  return {
    ...rawLesson,
    // De-serialized structured fields
    id: rawLesson.id,
    slug: rawLesson.slug,
    version: rawLesson.version || '1.0.0',
    evidenceLevel: rawLesson.evidence_level || 'high',
    reviewed: !!rawLesson.reviewed,
    reviewer: rawLesson.reviewer || 'Dr. Evelyn Pierce, AuD',

    // Content keys normalized with fallback structures
    hero: {
      tagline: rawJson.hero?.tagline || '',
      intro: rawJson.hero?.intro || ''
    },
    learningOutcomes: Array.isArray(rawJson.learningOutcomes) ? rawJson.learningOutcomes : [],
    keyTakeaways: Array.isArray(rawJson.keyTakeaways) ? rawJson.keyTakeaways : [],
    references: Array.isArray(rawJson.references) ? rawJson.references : [],
    content: Array.isArray(rawJson.content) ? rawJson.content : [],
    
    warmup: {
      question: rawJson.warmup?.question || '',
      options: Array.isArray(rawJson.warmup?.options) ? rawJson.warmup?.options : [],
      correctAnswer: rawJson.warmup?.correctAnswer || ''
    },
    
    assessment: {
      scenario: rawJson.assessment?.scenario || '',
      options: Array.isArray(rawJson.assessment?.options) ? rawJson.assessment?.options : [],
      correctAnswer: rawJson.assessment?.correctAnswer || '',
      explanation: rawJson.assessment?.explanation || ''
    },
    
    revision: {
      mnemonic: rawJson.revision?.mnemonic || '',
      mistakes: Array.isArray(rawJson.revision?.mistakes) ? rawJson.revision?.mistakes : []
    },

    interactive: {
      required: !!rawJson.interactive?.required,
      widget: rawJson.interactive?.widget || 'default',
      illustration: rawJson.interactive?.illustration || 'default',
      simulation: !!rawJson.interactive?.simulation,
      audioSamples: !!rawJson.interactive?.audioSamples
    },

    examFocus: {
      importance: rawJson.examFocus?.importance || 'Medium',
      previouslyAsked: Array.isArray(rawJson.examFocus?.previouslyAsked) ? rawJson.examFocus?.previouslyAsked : [],
      commonExamQuestions: Array.isArray(rawJson.examFocus?.commonExamQuestions) ? rawJson.examFocus?.commonExamQuestions : []
    },

    clinicalConnection: {
      whyItMatters: rawJson.clinicalConnection?.whyItMatters || '',
      whereUsed: rawJson.clinicalConnection?.whereUsed || '',
      associatedTests: Array.isArray(rawJson.clinicalConnection?.associatedTests) ? rawJson.clinicalConnection?.associatedTests : [],
      associatedDisorders: Array.isArray(rawJson.clinicalConnection?.associatedDisorders) ? rawJson.clinicalConnection?.associatedDisorders : [],
      associatedInstruments: Array.isArray(rawJson.clinicalConnection?.associatedInstruments) ? rawJson.clinicalConnection?.associatedInstruments : []
    },

    connections: {
      prerequisites: Array.isArray(rawJson.connections?.prerequisites) ? rawJson.connections?.prerequisites : [],
      buildsToward: Array.isArray(rawJson.connections?.buildsToward) ? rawJson.connections?.buildsToward : [],
      oftenConfusedWith: Array.isArray(rawJson.connections?.oftenConfusedWith) ? rawJson.connections?.oftenConfusedWith : [],
      usedIn: Array.isArray(rawJson.connections?.usedIn) ? rawJson.connections?.usedIn : []
    }
  };
}

/**
 * Validates the minimum layout elements required to render the Learning Engine.
 * @param {object} normalizedLesson - The normalized lesson structure.
 * @returns {{ valid: boolean, missing: Array<string> }}
 */
export function validateLesson(normalizedLesson) {
  const missing = [];
  if (!normalizedLesson) {
    return { valid: false, missing: ['lesson_record_null'] };
  }

  if (!normalizedLesson.hero.tagline) missing.push('hero.tagline');
  if (!normalizedLesson.hero.intro) missing.push('hero.intro');
  if (!normalizedLesson.learningOutcomes.length) missing.push('learningOutcomes');
  if (!normalizedLesson.content.length) missing.push('content');
  if (!normalizedLesson.assessment.scenario) missing.push('assessment.scenario');
  if (!normalizedLesson.assessment.correctAnswer) missing.push('assessment.correctAnswer');

  return {
    valid: missing.length === 0,
    missing
  };
}

/**
 * Calculates a content quality and health score for a lesson.
 * @param {object} normalizedLesson - The normalized lesson structure.
 * @returns {{ score: number, hero: boolean, warmup: boolean, playground: boolean, illustration: boolean, clinicalChallenge: boolean, references: boolean, summary: boolean }}
 */
export function getLessonHealth(normalizedLesson) {
  if (!normalizedLesson) {
    return {
      score: 0,
      hero: false,
      warmup: false,
      playground: false,
      illustration: false,
      clinicalChallenge: false,
      references: false,
      summary: false
    };
  }

  const checks = {
    hero: !!normalizedLesson.hero.tagline && !!normalizedLesson.hero.intro,
    warmup: !!normalizedLesson.warmup.question && normalizedLesson.warmup.options.length > 0,
    playground: normalizedLesson.content.some(s => s.type === 'playground'),
    illustration: !!normalizedLesson.interactive.illustration && normalizedLesson.interactive.illustration !== 'default',
    clinicalChallenge: !!normalizedLesson.assessment.scenario,
    references: normalizedLesson.references.length > 0,
    summary: normalizedLesson.keyTakeaways.length > 0
  };

  const keys = Object.keys(checks);
  const passed = keys.filter(k => checks[k]).length;
  const score = Math.round((passed / keys.length) * 100);

  return {
    score,
    ...checks
  };
}
