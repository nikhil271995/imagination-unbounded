'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CATEGORY_LABELS,
  STUDIO_WORKS,
  formatMoney,
  type WorkCategory
} from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Palette Study',
    detail:
      'Share your occasion, surface, or room palette. Within 48 hours we confirm timeline, investment, and colour direction.'
  },
  {
    step: '02',
    title: 'Studio Execution',
    detail:
      'Painted completely freehand in single-stroke gouache or primed acrylic—never digitally printed or traced.'
  },
  {
    step: '03',
    title: 'Sealing & Delivery',
    detail:
      'Archival varnish or optical UV resin cure, followed by insured flat-pack or custom-crated courier worldwide.'
  }
];

export default function CommissionsClient() {
  const { currency, openInquiry } = useStudio();
  const [selectedCat, setSelectedCat] = useState<WorkCategory>('weddings');

  const activeWork =
    STUDIO_WORKS.find((w) => w.category === selectedCat) ?? STUDIO_WORKS[0];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="border-b border-hairline pb-10">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-cobalt">
          Bespoke Commissions · Worldwide Shipping
        </p>
        <h1 className="mt-3 font-display text-5xl text-forest md:text-6xl">
          Commission a Studio Piece
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
          Select a discipline below to inspect deliverables, lead times, and
          starting investment—then submit a structured brief directly to the
          Pune &amp; Hyderabad studio desk.
        </p>
      </div>

      {/* Interactive Configurator / Selector */}
      <section className="mt-12 grid border border-hairline bg-white lg:grid-cols-12">
        <div className="border-b border-hairline bg-surface p-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-8">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-slate">
            Select Commission Discipline
          </p>
          <div className="mt-5 space-y-2.5">
            {(Object.keys(CATEGORY_LABELS) as WorkCategory[]).map((cat) => {
              const work = STUDIO_WORKS.find((w) => w.category === cat);
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`flex w-full items-center justify-between border px-4 py-3.5 text-left transition ${
                    active
                      ? 'border-forest bg-forest text-canvas'
                      : 'border-hairline bg-white text-forest hover:border-forest'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium">
                      {CATEGORY_LABELS[cat]}
                    </p>
                    {work?.flagship ? (
                      <p
                        className={`mt-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] ${
                          active ? 'text-canvas/75' : 'text-cobalt'
                        }`}
                      >
                        Flagship Tier
                      </p>
                    ) : null}
                  </div>
                  {work ? (
                    <span
                      className={`font-mono text-xs ${
                        active ? 'text-canvas' : 'text-slate'
                      }`}
                    >
                      {formatMoney(work.priceInr, work.priceUsd, currency)}+
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 p-6 lg:col-span-8 lg:grid-cols-12 lg:p-10">
          <div className="relative aspect-[4/3] bg-surface lg:col-span-6 lg:aspect-auto">
            <Image
              src={activeWork.image}
              alt={activeWork.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-cobalt">
                {activeWork.flagship
                  ? activeWork.flagshipLabel
                  : 'Studio Offering'}
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                {activeWork.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {activeWork.summary}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-hairline py-4 text-xs">
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                    Starting At
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-medium text-forest">
                    {formatMoney(
                      activeWork.priceInr,
                      activeWork.priceUsd,
                      currency
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.14em] text-slate">
                    Lead Time
                  </dt>
                  <dd className="mt-1 font-mono text-sm text-forest">
                    {activeWork.leadTime}
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-2">
                {activeWork.deliverables.map((d) => (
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

            <button
              type="button"
              onClick={() =>
                openInquiry({
                  kind: 'commission',
                  category: CATEGORY_LABELS[activeWork.category],
                  title: `Commission: ${activeWork.title}`
                })
              }
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 bg-forest px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
            >
              Start Brief for {CATEGORY_LABELS[activeWork.category]}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mt-16">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-slate">
          How Commissions Work
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((p) => (
            <div key={p.step} className="border border-hairline bg-surface p-7">
              <p className="font-mono text-xs text-cobalt">{p.step}</p>
              <h3 className="mt-2 font-display text-2xl text-forest">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
