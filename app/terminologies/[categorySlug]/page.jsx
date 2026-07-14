import { notFound } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getCategoryOverview } from '@/lib/supabase/categoryService';
import CategoryExplorerClient from './CategoryExplorerClient';

/**
 * Filter utility to prune sections, modules, and lessons matching the query string.
 * @param {Array} chapters - Nested chapters list.
 * @param {string} query - Cleaned query term.
 * @returns {Array} Filtered list.
 */
function filterChaptersByQuery(chapters, query) {
  if (!query) return chapters;
  const lowerQuery = query.toLowerCase();

  return chapters.map(chapter => {
    const filteredModules = chapter.modules.map(mod => {
      const matchesMod = mod.title.toLowerCase().includes(lowerQuery) || mod.description.toLowerCase().includes(lowerQuery);
      const filteredLessons = mod.terminologies.filter(lesson => 
        lesson.title.toLowerCase().includes(lowerQuery)
      );

      if (matchesMod || filteredLessons.length > 0) {
        return {
          ...mod,
          terminologies: filteredLessons.length > 0 ? filteredLessons : mod.terminologies
        };
      }
      return null;
    }).filter(Boolean);

    if (
      filteredModules.length > 0 || 
      chapter.title.toLowerCase().includes(lowerQuery) || 
      chapter.description.toLowerCase().includes(lowerQuery)
    ) {
      return {
        ...chapter,
        modules: filteredModules
      };
    }
    return null;
  }).filter(Boolean);
}

export default async function Page({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const categorySlug = resolvedParams.categorySlug;
  const searchQuery = resolvedSearchParams.q || '';

  // 1. Fetch user session securely on the server
  let userId = null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) userId = user.id;
  } catch (e) {
    console.warn('[CategoryPage] Auth context unavailable, falling back to guest.', e);
  }

  // 2. Fetch category hierarchy overview from Supabase
  const categoryData = await getCategoryOverview(categorySlug, userId);

  if (!categoryData) {
    notFound();
  }

  // 3. Apply search query pruning on the database-backed dataset
  const filteredChapters = filterChaptersByQuery(categoryData.chapters, searchQuery);
  const filteredCategoryData = {
    ...categoryData,
    chapters: filteredChapters
  };

  return (
    <CategoryExplorerClient
      categoryData={filteredCategoryData}
      categorySlug={categorySlug}
    />
  );
}