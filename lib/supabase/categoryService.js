import { createSupabaseServerClient } from './server';

/**
 * Fetches all categories, ordered by display_order.
 * @returns {Promise<Array>}
 */
export async function getAllCategories() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('[getAllCategories] Error:', error);
      return [];
    }
    return data || [];
  } catch (e) {
    return [];
  }
}

/**
 * Fetches a single category by its slug.
 * @param {string} slug - The category slug.
 * @returns {Promise<object|null>}
 */
export async function getCategoryBySlug(slug) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      console.warn(`[getCategoryBySlug] Not found or error for slug: ${slug}`, error);
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

/**
 * Fetches all sections belonging to a category, ordered by display_order.
 * @param {string} categoryId - The parent category UUID.
 * @returns {Promise<Array>}
 */
export async function getSectionsByCategory(categoryId) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('sections')
      .select('*')
      .eq('category_id', categoryId)
      .order('display_order', { ascending: true });

    if (error) {
      console.error(`[getSectionsByCategory] Error for ID ${categoryId}:`, error);
      return [];
    }
    return data || [];
  } catch (e) {
    return [];
  }
}

/**
 * Fetches all modules belonging to a section, ordered by display_order.
 * @param {string} sectionId - The parent section UUID.
 * @returns {Promise<Array>}
 */
export async function getModulesBySection(sectionId) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('modules')
      .select('*')
      .eq('section_id', sectionId)
      .order('display_order', { ascending: true });

    if (error) {
      console.error(`[getModulesBySection] Error for ID ${sectionId}:`, error);
      return [];
    }
    return data || [];
  } catch (e) {
    return [];
  }
}

/**
 * Fetches all published curriculum lessons belonging to a module, ordered by lesson_order.
 * @param {string} moduleId - The parent module UUID.
 * @returns {Promise<Array>}
 */
export async function getCurriculumByModule(moduleId) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('curriculum')
      .select('*')
      .eq('module_id', moduleId)
      .eq('lesson_status', 'published')
      .order('lesson_order', { ascending: true });

    if (error) {
      console.error(`[getCurriculumByModule] Error for ID ${moduleId}:`, error);
      return [];
    }
    return data || [];
  } catch (e) {
    return [];
  }
}

/**
 * Computes the complete hierarchical overview for a syllabus category slug.
 * Resolves categories, sections, modules, curriculum lessons, and user progress.
 * @param {string} categorySlug - Category URL identifier.
 * @param {string|null} userId - The authenticated user UUID (if logged in).
 * @returns {Promise<object|null>}
 */
export async function getCategoryOverview(categorySlug, userId = null) {
  try {
    const supabase = await createSupabaseServerClient();

    // 1. Fetch main category
    const category = await getCategoryBySlug(categorySlug);
    if (!category) return null;

    // 2. Fetch sections
    const sections = await getSectionsByCategory(category.id);

    // 3. Fetch user progress if authenticated
    let userProgressMap = {};
    if (userId) {
      const { data: progressData, error: progressErr } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', userId);

      if (!progressErr && progressData) {
        progressData.forEach(row => {
          // Map either by a dedicated lesson_slug key or lowercased action parameters
          const slugKey = row.lesson_slug || row.slug || row.topic?.toLowerCase().replace(/\s+/g, '-');
          if (slugKey) {
            userProgressMap[slugKey] = row.action || 'Completed';
          }
        });
      }
    }

    // 4. Nested assembly of hierarchy (Sections -> Modules -> Lessons)
    const sectionsHierarchy = [];
    for (const section of sections) {
      const modules = await getModulesBySection(section.id);
      const modulesHierarchy = [];

      for (const mod of modules) {
        const lessons = await getCurriculumByModule(mod.id);

        // Map lessons to rows with progress state
        const mappedLessons = lessons.map(lesson => {
          let status = 'start';
          const userAction = userProgressMap[lesson.slug];
          if (userAction) {
            status = userAction.toLowerCase() === 'reading' ? 'reading' : 'completed';
          }
          return {
            id: lesson.id,
            slug: lesson.slug,
            title: lesson.title,
            difficulty: lesson.difficulty,
            time: `${lesson.estimated_minutes} min`,
            status
          };
        });

        // Compute module progress completion rate
        const total = mappedLessons.length;
        const completed = mappedLessons.filter(l => l.status === 'completed').length;
        const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

        modulesHierarchy.push({
          id: mod.id,
          title: mod.title,
          description: mod.description,
          difficulty: mod.difficulty,
          iconName: mod.icon_name || 'BookOpen',
          readTime: `${mod.estimated_minutes} min`,
          termCount: mappedLessons.length,
          progress: progressPercent,
          terminologies: mappedLessons
        });
      }

      sectionsHierarchy.push({
        id: section.id,
        number: section.display_order,
        title: section.title,
        description: section.description,
        modules: modulesHierarchy
      });
    }

    // 5. Compute dynamic statistics
    let totalSections = sections.length;
    let totalModules = 0;
    let totalLessons = 0;
    let totalMinutes = 0;

    sectionsHierarchy.forEach(sec => {
      totalModules += sec.modules.length;
      sec.modules.forEach(m => {
        totalLessons += m.terminologies.length;
        // Parse minutes from module readTime or default
        const mins = parseInt(m.readTime) || 0;
        totalMinutes += mins;
      });
    });

    const totalHours = Math.max(1, Math.round(totalMinutes / 60));

    const stats = [
      { text: `${totalSections} Sections`, iconName: 'Layers' },
      { text: `${totalModules} Modules`, iconName: 'Brain' },
      { text: `${totalLessons} Lessons`, iconName: 'BookOpen' },
      { text: `~${totalHours} Hours`, iconName: 'Clock' }
    ];

    return {
      id: category.id,
      title: category.title,
      description: category.description,
      illustration: category.illustration || 'default',
      difficulty: category.difficulty || 'Medium',
      breadcrumbs: ['Syllabus', category.title],
      stats,
      chapters: sectionsHierarchy
    };
  } catch (e) {
    console.error(`[getCategoryOverview] Error generating overview for slug: ${categorySlug}`, e);
    return null;
  }
}
