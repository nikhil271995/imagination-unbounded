'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import {
  PRACTICE_CITIES,
  WORKSHOP_HERO_IMAGE,
  WORKSHOP_SESSIONS,
  formatMoney
} from '@/lib/catalog';
import { useStudio } from '@/components/shell/StudioContext';

export default function WorkshopsClient() {
  const { currency, openInquiry } = useStudio();
  const [filterCity, setFilterCity] = useState<string>('All');

  const cities = useMemo(() => {
    return ['All', ...Array.from(new Set(WORKSHOP_SESSIONS.map((s) => s.city)))];
  }, []);

  const sessions = useMemo(() => {
    if (filterCity === 'All') return WORKSHOP_SESSIONS;
    return WORKSHOP_SESSIONS.filter((s) => s.city === filterCity);
  }, [filterCity]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <section className="grid items-center gap-10 border-b border-hairline pb-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-cobalt">
            2,500+ Students Taught · India &amp; Vietnam
          </p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-forest md:text-6xl">
            Workshops &amp; Botanical Retreats
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate">
            Small-group, hands-on instruction in double-loaded one-stroke
            gouache, colour mixing, and botanical composition. Every seat
            includes cold-pressed cotton paper, studio brushes, and shared
            ceramic palettes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                openInquiry({
                  kind: 'workshop',
                  category: 'Private Group / City Request',
                  title: 'Request a Private Workshop or New City'
                })
              }
              className="inline-flex items-center gap-2.5 bg-forest px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
            >
              Book Private Group <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/10] border border-hairline bg-surface lg:col-span-6">
          <Image
            src={WORKSHOP_HERO_IMAGE.image}
            alt={WORKSHOP_HERO_IMAGE.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Filter */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl text-forest">
            Upcoming Calendar &amp; Priority Lists
          </h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilterCity(c)}
                className={`border px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition ${
                  filterCity === c
                    ? 'border-forest bg-forest text-canvas'
                    : 'border-hairline bg-white text-slate hover:border-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {sessions.map((ws) => (
            <article
              key={ws.id}
              className="flex flex-col justify-between border border-hairline bg-white p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cobalt">
                    {ws.format}
                  </span>
                  <span
                    className={`px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] ${
                      ws.status === 'waitlist'
                        ? 'bg-surface text-slate'
                        : ws.status === 'filling_fast'
                          ? 'bg-cobalt/10 text-cobalt'
                          : 'bg-malachite/10 text-malachite'
                    }`}
                  >
                    {ws.status === 'waitlist'
                      ? 'Priority Waitlist'
                      : `${ws.seatsLeft} of ${ws.seatsTotal} seats left`}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl text-forest">
                  {ws.city} · {ws.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate">{ws.region}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate">
                  {ws.focus}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-xs text-forest/90">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-cobalt" />
                    {ws.dateLabel}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-cobalt" />
                    {ws.venue}
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-cobalt" />
                    Capped at {ws.seatsTotal} painters for personal feedback
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-5">
                <div>
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-slate">
                    Per Seat · Materials Included
                  </p>
                  <p className="mt-0.5 font-mono text-base font-medium text-forest">
                    {formatMoney(ws.priceInr, ws.priceUsd, currency)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      kind: 'workshop',
                      category: ws.format,
                      title:
                        ws.status === 'waitlist'
                          ? `Join Waitlist: ${ws.city}`
                          : `Reserve Seat: ${ws.city} — ${ws.title}`,
                      city: ws.city,
                      preferredDate: `${ws.city} · ${ws.dateLabel}`
                    })
                  }
                  className="bg-forest px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-canvas transition hover:bg-cobalt"
                >
                  {ws.status === 'waitlist' ? 'Join Waitlist' : 'Reserve Seat'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tour Footprint */}
      <section className="mt-16 border border-hairline bg-surface p-8 md:p-10">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
          Workshop Footprint
        </p>
        <h2 className="mt-2 font-display text-3xl text-forest">
          Cities where the atelier travels
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate">
          Pune and Hyderabad host recurring monthly paint dates; heritage tours
          and private retreats rotate seasonally across India and Vietnam.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {PRACTICE_CITIES.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() =>
                openInquiry({
                  kind: 'workshop',
                  category: 'City Workshop Request',
                  title: `Request Workshop in ${city}`,
                  city,
                  preferredDate: city
                })
              }
              className="border border-hairline bg-white px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-forest transition hover:border-cobalt hover:text-cobalt"
            >
              {city}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
