'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import {
  AVAILABILITY_LABELS,
  CATEGORY_LABELS,
  formatMoney,
  type StudioWork
} from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';

export default function WorkDetailModal({
  work,
  onClose
}: {
  work: StudioWork | null;
  onClose: () => void;
}) {
  const { currency, openInquiry } = useStudio();

  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest/65 p-4 backdrop-blur-sm md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-hairline bg-canvas md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-hairline bg-canvas text-forest transition hover:border-forest hover:bg-forest hover:text-canvas"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/3] bg-surface md:col-span-6 md:aspect-auto md:min-h-[520px]">
          <Image
            src={work.image}
            alt={work.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-7 md:col-span-6 md:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-cobalt">
                {work.editionCode} · {CATEGORY_LABELS[work.category]}
              </span>
              {work.flagship ? (
                <span className="border border-cobalt/30 bg-cobalt/10 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-cobalt">
                  Flagship
                </span>
              ) : null}
            </div>

            <h2 className="mt-3 font-display text-3xl leading-tight text-forest md:text-4xl">
              {work.title}
            </h2>
            <p className="mt-2 text-sm text-slate">{work.subtitle}</p>

            <p className="mt-5 text-sm leading-relaxed text-forest/90">
              {work.summary}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-hairline py-4 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                  Investment
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-forest">
                  From {formatMoney(work.priceInr, work.priceUsd, currency)}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                  Lead Time
                </dt>
                <dd className="mt-1 font-mono text-sm text-forest">
                  {work.leadTime}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                  Medium
                </dt>
                <dd className="mt-1 text-forest">{work.medium}</dd>
              </div>
              <div>
                <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                  Dimensions
                </dt>
                <dd className="mt-1 text-forest">{work.dimensions}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                Included Deliverables
              </p>
              <ul className="mt-3 space-y-2">
                {work.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-sm text-forest/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-malachite" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-malachite">
              {AVAILABILITY_LABELS[work.availability]}
            </span>
            <button
              type="button"
              onClick={() => {
                const selected = work;
                onClose();
                openInquiry({
                  kind: 'commission',
                  category: CATEGORY_LABELS[selected.category],
                  title:
                    selected.availability === 'available'
                      ? `Acquire / Inquire: ${selected.title}`
                      : `Commission Similar: ${selected.title}`
                });
              }}
              className="inline-flex items-center gap-2.5 bg-forest px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
            >
              {work.availability === 'available'
                ? 'Acquire or Inquire'
                : 'Commission Similar'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
