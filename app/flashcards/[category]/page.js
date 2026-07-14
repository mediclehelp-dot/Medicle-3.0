import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getCategoryBySlug } from '@/lib/supabase/categoryService';

export default async function Page({ params }) {
  const resolvedParams = await params;
  const categorySlug = resolvedParams.category;

  const categoryData = await getCategoryBySlug(categorySlug);

  if (!categoryData) {
    notFound();
  }

  return (
    <div className="terminologies-shell">
      <header className="terminologies-header">
        <div>
          <p className="terminologies-eyebrow">{categoryData.title}</p>
          <h1>{categoryData.title} Flashcards</h1>
          <p>{categoryData.description}</p>
        </div>
        <Link href="/terminologies" className="medicle-button medicle-button-secondary">
          <ChevronLeft size={18} /> Back to Categories
        </Link>
      </header>
      <main className="terminologies-grid">
        <div className="terminologies-empty">Flashcards for this category are coming soon. Check the latest study decks later.</div>
      </main>
    </div>
  );
}
