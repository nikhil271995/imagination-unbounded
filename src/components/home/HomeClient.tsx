'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';
import {
  COLLABORATIONS,
  PRACTICE_CITIES,
  STUDIO_HERO,
  STUDIO_PROCESS_IMAGE,
  STUDIO_WORKS,
  WORKSHOP_HERO_IMAGE,
  WORKSHOP_SESSIONS,
  formatMoney,
  type StudioWork
} from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';
import WorkCard from '@/components/works/WorkCard';
import WorkDetailModal from '@/components/works/WorkDetailModal';

export default function HomeClient() {
  const { currency, openInquiry } = useStudio();
  const [selectedWork, setSelectedWork] = useState<StudioWork | null>(null);

  const flagshipWorks = STUDIO_WORKS.filter((w) => w.flagship);
  const additionalWorks = STUDIO_WORKS.filter((w) => !w.flagship);
  const nextWorkshops = WORKSHOP_SESSIONS.slice(0, 3);

  return (
    <>
      {/* 1. Split Architectural Hero */}
      <section className="border-b border-hairline bg-forest text-canvas">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-14 md:px-10 md:py-20 lg:col-span-6 lg:border-r lg:border-canvas/15">
            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-canvas/65">
                One-Stroke Botanical Studio · Est. 2017
              </p>
              <h1 className="mt-6 font-display text-[clamp(3rem,6vw,5.25rem)] leading-[0.96] tracking-tight text-canvas">
                Collector florals,
                <br />
                <em className="italic text-canvas/85">painted in one pull.</em>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-canvas/80 md:text-lg">
                Neha builds bespoke bridal suites, heirloom hand-painted glass
                vessels, and collector gouache originals from Pune &amp;
                Hyderabad—and teaches the single-stroke discipline across 12
                cities and international retreats.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      kind: 'commission',
                      category: 'Flagship Commission',
                      title: 'Commission a Flagship Piece'
                    })
                  }
                  className="inline-flex items-center gap-2.5 bg-canvas px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-forest transition hover:bg-surface"
                >
                  Commission a Piece <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/workshops"
                  className="inline-flex items-center gap-2 border border-canvas/35 px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:border-canvas hover:bg-canvas/10"
                >
                  Book a Workshop
                </Link>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-canvas/15 pt-7">
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-canvas/60">
                  Community
                </dt>
                <dd className="mt-1 font-display text-3xl text-canvas">
                  134k+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-canvas/60">
                  Students Taught
                </dt>
                <dd className="mt-1 font-display text-3xl text-canvas">
                  2,500+
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-canvas/60">
                  Tour Footprint
                </dt>
                <dd className="mt-1 font-display text-3xl text-canvas">
                  12 Cities
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative min-h-[420px] bg-surface lg:col-span-6 lg:min-h-[640px]">
            <Image
              src={STUDIO_HERO.image}
              alt={STUDIO_HERO.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between border border-hairline bg-canvas/95 px-4 py-3 text-forest backdrop-blur-sm">
              <div>
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-cobalt">
                  Signature Discipline
                </p>
                <p className="text-sm font-medium">
                  Double-loaded opaque gouache on 300gsm cotton rag
                </p>
              </div>
              <Link
                href="/works"
                className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-forest underline underline-offset-4 hover:text-cobalt"
              >
                All Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Orders — The Primary Commercial Showcase */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
              <Sparkles className="h-3.5 w-3.5" /> Flagship Commissions &amp;
              Originals
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-forest md:text-5xl">
              Flagship orders built to keep.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate">
            Our highest-craft studio engagements—tailored for weddings,
            architectural interiors, and collectors. Click any flagship piece
            for deliverables, lead times, and direct brief submission.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {flagshipWorks.map((work) => (
            <WorkCard key={work.id} work={work} onSelect={setSelectedWork} />
          ))}
        </div>
      </section>

      {/* 3. Secondary Offerings ("And Others") — Clean Curated Strip */}
      <section className="border-y border-hairline bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-slate">
                Additional Studio Offerings
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest md:text-4xl">
                Keepsake editions, bridal henna &amp; smaller studies.
              </h2>
            </div>
            <Link
              href="/works"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cobalt hover:text-forest"
            >
              Browse complete catalog <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {additionalWorks.map((work) => (
              <WorkCard key={work.id} work={work} onSelect={setSelectedWork} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Craft Proof & Process */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] border border-hairline bg-surface lg:col-span-6">
            <Image
              src={STUDIO_PROCESS_IMAGE.image}
              alt={STUDIO_PROCESS_IMAGE.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
              The Technique
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-forest md:text-5xl">
              Two pigments on one chisel brush. Zero underdrawing.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate">
              Every commission relies on traditional double-loaded one-stroke
              technique: light and shadow blend directly on the bristle during
              a single unbroken pull. Because there are no second passes, each
              petal carries crisp edges and organic colour depth impossible to
              print.
            </p>

            <div className="mt-8 grid gap-4 border-t border-hairline pt-7 sm:grid-cols-2">
              <div className="border border-hairline bg-white p-5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cobalt">
                  01 · Private &amp; Bridal Clients
                </p>
                <p className="mt-2 text-sm text-slate">
                  Custom Kohbar wedding crests, heirloom dining vessels, and
                  framed botanical gifts shipped worldwide.
                </p>
              </div>
              <div className="border border-hairline bg-white p-5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cobalt">
                  02 · Brand &amp; Retail Houses
                </p>
                <p className="mt-2 text-sm text-slate">
                  Multi-year palette collaborations with Flash Paints, packaging
                  capsules with Potpourri, and live launch activations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Workshops & Retreats — Direct Seat Booking */}
      <section className="border-t border-hairline bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
                Workshops &amp; Retreats
              </p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-forest md:text-5xl">
                Learn the stroke in person.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                From 90-minute weekend paint dates in Pune and Hyderabad to
                four-day residential retreats in Udaipur and Vietnam. All
                gouache palettes, flat brushes, and cotton paper are waiting at
                your seat.
              </p>

              <div className="relative mt-7 aspect-[16/10] border border-hairline bg-white">
                <Image
                  src={WORKSHOP_HERO_IMAGE.image}
                  alt={WORKSHOP_HERO_IMAGE.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {PRACTICE_CITIES.map((city) => (
                  <span
                    key={city}
                    className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-slate"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {nextWorkshops.map((ws) => (
                <div
                  key={ws.id}
                  className="flex flex-col justify-between gap-5 border border-hairline bg-white p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cobalt">
                        {ws.format}
                      </span>
                      <span
                        className={`px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] ${
                          ws.status === 'filling_fast'
                            ? 'bg-cobalt/10 text-cobalt'
                            : 'bg-malachite/10 text-malachite'
                        }`}
                      >
                        {ws.seatsLeft} seats left
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-forest">
                      {ws.city} — {ws.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" /> {ws.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> {ws.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                    <p className="font-mono text-base font-medium text-forest">
                      {formatMoney(ws.priceInr, ws.priceUsd, currency)}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        openInquiry({
                          kind: 'workshop',
                          category: ws.format,
                          title: `${ws.city}: ${ws.title}`,
                          city: ws.city,
                          preferredDate: `${ws.city} · ${ws.dateLabel}`
                        })
                      }
                      className="bg-forest px-5 py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-canvas transition hover:bg-cobalt"
                    >
                      Reserve Seat
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border border-hairline bg-canvas p-6">
                <p className="text-sm text-slate">
                  Planning a private studio paint date, bridal party session, or
                  corporate offsite?
                </p>
                <Link
                  href="/workshops"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cobalt hover:text-forest"
                >
                  Full Schedule &amp; Private Groups{' '}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Brand Partnerships Preview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
              Commercial &amp; Brand Work
            </p>
            <h2 className="mt-2 font-display text-4xl text-forest">
              Selected Brand Collaborations
            </h2>
          </div>
          <Link
            href="/collaborations"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cobalt hover:text-forest"
          >
            Partner with the Studio <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {COLLABORATIONS.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between border border-hairline bg-white p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate">
                  <span className="text-cobalt">{c.partner}</span>
                  <span>{c.duration}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl text-forest">
                  {c.scope}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {c.summary}
                </p>
              </div>
              <ul className="mt-6 space-y-2 border-t border-hairline pt-5 text-xs text-forest/90">
                {c.outcomes.map((o) => (
                  <li key={o} className="font-mono">
                    · {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <WorkDetailModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </>
  );
}
