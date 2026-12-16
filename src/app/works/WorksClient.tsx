'use client';

import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  STUDIO_WORKS,
  type StudioWork,
  type WorkCategory
} from '@/lib/catalog';
import WorkCard from '@/components/works/WorkCard';
import WorkDetailModal from '@/components/works/WorkDetailModal';

const CATEGORIES: ('all' | WorkCategory)[] = [
  'all',
  'weddings',
  'vessels',
  'originals',
  'cases',
  'henna'
];

export default function WorksClient() {
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategory>(
    'all'
  );
  const [tierFilter, setTierFilter] = useState<'all' | 'flagship' | 'other'>(
    'all'
  );
  const [selected, setSelected] = useState<StudioWork | null>(null);

  const filtered = useMemo(() => {
    return STUDIO_WORKS.filter((w) => {
      if (activeCategory !== 'all' && w.category !== activeCategory) {
        return false;
      }
      if (tierFilter === 'flagship' && !w.flagship) return false;
      if (tierFilter === 'other' && w.flagship) return false;
      return true;
    });
  }, [activeCategory, tierFilter]);

  const flagshipList = filtered.filter((w) => w.flagship);
  const otherList = filtered.filter((w) => !w.flagship);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="border-b border-hairline pb-10">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-cobalt">
          Curated Catalog · Originals &amp; Made-to-Order
        </p>
        <h1 className="mt-3 font-display text-5xl text-forest md:text-6xl">
          Works &amp; Flagship Editions
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          Every work shown here is painted by hand in Neha&rsquo;s studio using
          artist-grade gouache and archival surfaces. Filter by flagship tier or
          craft discipline below.
        </p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`border px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition ${
                  activeCategory === cat
                    ? 'border-forest bg-forest text-canvas'
                    : 'border-hairline bg-white text-slate hover:border-forest hover:text-forest'
                }`}
              >
                {cat === 'all' ? 'All Disciplines' : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div className="flex items-center border border-hairline bg-white">
            {(
              [
                { id: 'all', label: 'All Tiers' },
                { id: 'flagship', label: 'Flagship Only' },
                { id: 'other', label: 'Studio & Keepsakes' }
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierFilter(t.id)}
                className={`px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition ${
                  tierFilter === t.id
                    ? 'bg-cobalt text-canvas'
                    : 'text-slate hover:text-forest'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-hairline bg-surface p-12 text-center mt-10">
          <p className="font-display text-2xl text-forest">
            No works match this filter combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setTierFilter('all');
            }}
            className="mt-4 bg-forest px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-canvas"
          >
            Reset Filters
          </button>
        </div>
      ) : null}

      {flagshipList.length > 0 ? (
        <section className="mt-12">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-display text-3xl text-forest">
              Flagship Commissions &amp; Collector Works
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt">
              {flagshipList.length} Flagship
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {flagshipList.map((work) => (
              <WorkCard key={work.id} work={work} onSelect={setSelected} />
            ))}
          </div>
        </section>
      ) : null}

      {otherList.length > 0 ? (
        <section className="mt-16 border-t border-hairline pt-12">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-display text-3xl text-forest">
              Additional Offerings &amp; Studio Studies
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate">
              {otherList.length} Editions
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {otherList.map((work) => (
              <WorkCard key={work.id} work={work} onSelect={setSelected} />
            ))}
          </div>
        </section>
      ) : null}

      <WorkDetailModal work={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
