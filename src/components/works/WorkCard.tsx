'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  formatMoney,
  type StudioWork
} from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';

export default function WorkCard({
  work,
  onSelect
}: {
  work: StudioWork;
  onSelect: (w: StudioWork) => void;
}) {
  const { currency } = useStudio();

  return (
    <article className="group flex flex-col border border-hairline bg-white transition hover:border-forest">
      <button
        type="button"
        onClick={() => onSelect(work)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-surface text-left"
      >
        <Image
          src={work.image}
          alt={work.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 bg-canvas/95 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-forest">
          {work.editionCode}
        </span>
        {work.flagship ? (
          <span className="absolute right-3 top-3 bg-forest px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-canvas">
            Flagship
          </span>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cobalt">
            {CATEGORY_LABELS[work.category]}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-snug text-forest">
            <button
              type="button"
              onClick={() => onSelect(work)}
              className="text-left transition group-hover:text-cobalt"
            >
              {work.title}
            </button>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">
            {work.subtitle}
          </p>
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-hairline pt-4">
          <div>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-slate">
              {AVAILABILITY_LABELS[work.availability]}
            </p>
            <p className="mt-1 font-mono text-sm font-medium text-forest">
              From {formatMoney(work.priceInr, work.priceUsd, currency)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(work)}
            className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-forest transition group-hover:text-cobalt"
          >
            Inspect <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
