import { createSupabaseServerClient } from './server';

/**
 * Fetches a lesson, its curriculum metadata, and its related assets from Supabase in a single operation.
 * @param {string} slug - The lesson slug.
 * @returns {Promise<{ lesson: object|null, curriculum: object|null, assets: Array }>}
 */
export async function getLessonWithCurriculum(slug) {
  try {
    const supabase = await createSupabaseServerClient();

    // 1. Fetch curriculum metadata first to ensure it exists and is published
    const { data: curriculumData, error: currError } = await supabase
      .from('curriculum')
      .select('*')
      .eq('slug', slug)
      .eq('lesson_status', 'published')
      .single();

    if (currError || !curriculumData) {
      console.warn(`[getLessonWithCurriculum] Curriculum not found or not published for slug: ${slug}`, currError);
      return { lesson: null, curriculum: null, assets: [] };
    }

    // 2. Fetch the corresponding lesson body
    const { data: lessonData, error: lessError } = await supabase
      .from('lessons')
      .select('*')
      .eq('curriculum_id', curriculumData.id)
      .single();

    if (lessError || !lessonData) {
      console.warn(`[getLessonWithCurriculum] Lesson content not found for curriculum ID: ${curriculumData.id}`, lessError);
      return { lesson: null, curriculum: curriculumData, assets: [] };
    }

    // 3. Fetch any assets mapped to this lesson
    const { data: assetsData, error: assetsError } = await supabase
      .from('lesson_assets')
      .select('*')
      .eq('lesson_id', lessonData.id);

    if (assetsError) {
      console.error(`[getLessonWithCurriculum] Error loading assets for lesson ID: ${lessonData.id}`, assetsError);
    }

    return {
      lesson: lessonData,
      curriculum: curriculumData,
      assets: assetsData || []
    };
  } catch (e) {
    console.error(`[getLessonWithCurriculum] Database connection error for slug: ${slug}`, e);
    return { lesson: null, curriculum: null, assets: [] };
  }
}

/**
 * Fetches navigation metadata for the previous lesson.
 * @param {object} curriculum - The active lesson curriculum record.
 * @returns {Promise<object|null>}
 */
export async function getPreviousLesson(curriculum) {
  if (!curriculum?.previous_slug) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('curriculum')
      .select('slug, title, difficulty')
      .eq('slug', curriculum.previous_slug)
      .eq('lesson_status', 'published')
      .single();

    if (error) {
      console.warn(`[getPreviousLesson] Error resolving previous slug: ${curriculum.previous_slug}`, error);
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

/**
 * Fetches navigation metadata for the next lesson.
 * @param {object} curriculum - The active lesson curriculum record.
 * @returns {Promise<object|null>}
 */
export async function getNextLesson(curriculum) {
  if (!curriculum?.next_slug) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('curriculum')
      .select('slug, title, difficulty')
      .eq('slug', curriculum.next_slug)
      .eq('lesson_status', 'published')
      .single();

    if (error) {
      console.warn(`[getNextLesson] Error resolving next slug: ${curriculum.next_slug}`, error);
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

/**
 * Fetches all published lessons within a syllabus category.
 * @param {string} category - Category slug.
 * @returns {Promise<Array>}
 */
export async function getCategoryLessons(category) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('curriculum')
      .select('*')
      .eq('category', category)
      .eq('lesson_status', 'published')
      .order('lesson_order', { ascending: true });

    if (error) {
      console.error(`[getCategoryLessons] Error fetching category: ${category}`, error);
      return [];
    }
    return data || [];
  } catch (e) {
    return [];
  }
}
