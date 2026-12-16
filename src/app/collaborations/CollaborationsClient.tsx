'use client';

import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { COLLABORATIONS, STUDIO_HERO } from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';

const B2B_PILLARS = [
  {
    title: 'Packaging & Surface Pattern Licensing',
    detail:
      'Original hand-painted gouache florals digitized at 600 DPI with colour-separated layers for luxury boxes, textiles, and festive capsules.'
  },
  {
    title: 'Live Brand & VIP Store Activations',
    detail:
      'Live on-site personalization (monogrammed bottles, floral gift cards, keepsakes) at flagship retail launches in Mumbai, Delhi, Pune, and Hyderabad.'
  },
  {
    title: 'Executive & Wedding Guest Gifting',
    detail:
      'Numbered small-batch editions of hand-painted glass vessels or framed botanical studies for hospitality suites and milestone corporate gifts.'
  }
];

export default function CollaborationsClient() {
  const { openInquiry } = useStudio();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <section className="grid items-center gap-10 border-b border-hairline pb-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-cobalt">
            Commercial Partnerships · 134k+ Reach
          </p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-forest md:text-6xl">
            Brand Collaborations &amp; Bespoke Editions
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate">
            Imagination Unbounded partners selectively with art-material
            houses, luxury hospitality groups, and heritage lifestyle brands on
            custom product palettes, packaging artwork, and live client
            experiences.
          </p>
          <button
            type="button"
            onClick={() =>
              openInquiry({
                kind: 'collaboration',
                category: 'Brand Collaboration',
                title: 'Propose a Brand Partnership'
              })
            }
            className="mt-8 inline-flex items-center gap-2.5 bg-forest px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
          >
            Submit Brand Brief <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[4/3] border border-hairline bg-surface lg:col-span-5">
          <Image
            src={STUDIO_HERO.image}
            alt={STUDIO_HERO.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        {COLLABORATIONS.map((c) => (
          <div key={c.id} className="border border-hairline bg-white p-8">
            <div className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
              <span className="text-cobalt">{c.partner}</span>
              <span>{c.duration}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl text-forest">
              {c.scope}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              {c.summary}
            </p>
            <ul className="mt-6 space-y-2 border-t border-hairline pt-5">
              {c.outcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-2.5 text-sm text-forest/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-malachite" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-16 border-t border-hairline pt-12">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
          Commercial Capabilities
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {B2B_PILLARS.map((p) => (
            <div key={p.title} className="border border-hairline bg-surface p-7">
              <h3 className="font-display text-2xl text-forest">{p.title}</h3>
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
