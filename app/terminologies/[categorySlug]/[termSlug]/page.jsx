import { notFound } from 'next/navigation';
import { getLessonWithCurriculum, getPreviousLesson, getNextLesson } from '@/lib/supabase/lessonService';
import { normalizeLesson, validateLesson, getLessonHealth } from '@/lib/supabase/lessonValidator';
import LearningEngineClient from './LearningEngineClient';

export default async function Page({ params }) {
  const resolvedParams = await params;
  const lessonSlug = resolvedParams.termSlug; // Maps [termSlug] path parameter internally as lessonSlug

  // 1. Fetch lesson, curriculum metadata, and associated assets
  const { lesson, curriculum, assets } = await getLessonWithCurriculum(lessonSlug);

  if (!lesson || !curriculum) {
    notFound();
  }

  // 2. Normalize and check integrity of dynamic payload structure
  const normalizedLesson = normalizeLesson(lesson);
  const validation = validateLesson(normalizedLesson);

  if (!validation.valid) {
    console.warn(`[validateLesson] Lesson "${lessonSlug}" failed validation. Missing keys:`, validation.missing);
    notFound();
  }

  // 3. Compute structural content completeness and health scoring metrics
  const healthReport = getLessonHealth(normalizedLesson);
  console.info(`[getLessonHealth] Complete health score for "${lessonSlug}": ${healthReport.score}%`, healthReport);

  // 4. Resolve next/previous navigation pathways from curriculum mappings
  const previousLesson = await getPreviousLesson(curriculum);
  const nextLesson = await getNextLesson(curriculum);

  return (
    <LearningEngineClient
      lesson={normalizedLesson}
      curriculum={curriculum}
      previous={previousLesson}
      next={nextLesson}
    />
  );
}
