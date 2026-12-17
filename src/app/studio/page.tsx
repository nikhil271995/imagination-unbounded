import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, Mail } from 'lucide-react';
import {
  PRACTICE_CITIES,
  STUDIO_PROCESS_IMAGE,
  studioAsset
} from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'The Studio & Artist',
  description:
    'About Neha — one-stroke floral gouache artist based between Pune and Hyderabad, teaching workshops and creating heirloom commissions since 2017.'
};

const MILESTONES = [
  {
    year: '2017',
    note: 'Picked up a double-loaded flat shader brush and began daily one-stroke rose studies.'
  },
  {
    year: '2019',
    note: 'First intimate Pune studio workshop with eight painters; recurring weekend paint dates begin.'
  },
  {
    year: '2021',
    note: 'Expanded residency workshops to Hyderabad and launched online painting cohorts.'
  },
  {
    year: '2022',
    note: 'Multi-year pigment testing and signature palette collaboration with Flash Paints.'
  },
  {
    year: '2023',
    note: 'Five-city heritage workshop tour across Jamshedpur, Delhi, Jaipur, Jodhpur, and Udaipur.'
  },
  {
    year: '2024–Present',
    note: 'International retreats in Vietnam (Hoi An & Hue) alongside bespoke wedding & collector commissions.'
  }
];

export default function StudioPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <section className="grid items-center gap-12 border-b border-hairline pb-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-cobalt">
            About the Artist · Pune &amp; Hyderabad
          </p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-forest md:text-6xl">
            Neha — One-Stroke Floral Artist
          </h1>
          <p className="mt-6 text-base leading-relaxed text-forest/90">
            Working at the intersection of botanical illustration and
            calligraphic brush discipline, Neha paints petals in a single
            unbroken pull—loading two shades onto one flat brush so form and
            gradient appear simultaneously on cold-pressed cotton paper.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate">
            Since 2017, the studio has grown from a dining-table practice into a
            traveling teaching atelier with over 2,500 students taught across{' '}
            {PRACTICE_CITIES.length} Indian and international destinations,
            while taking on flagship bridal suites, heirloom hand-painted glass
            vessels, and brand collaborations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/commissions"
              className="inline-flex items-center gap-2 bg-forest px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
            >
              Start a Commission <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="mailto:hello@imaginationunbounded.in"
              className="inline-flex items-center gap-2 border border-hairline bg-white px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-forest transition hover:border-forest"
            >
              <Mail className="h-4 w-4" /> Press &amp; Direct Email
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] border border-hairline bg-surface lg:col-span-6">
          <Image
            src={STUDIO_PROCESS_IMAGE.image}
            alt={STUDIO_PROCESS_IMAGE.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
            Practice Timeline
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Nine years of daily brushwork.
          </h2>
        </div>

        <ol className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
          {MILESTONES.map((m) => (
            <li
              key={m.year}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt sm:col-span-3">
                {m.year}
              </span>
              <p className="text-sm leading-relaxed text-forest/90 sm:col-span-9">
                {m.note}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 border-t border-hairline pt-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-cobalt">
              Brand Identity · Official Vector Marks
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest">
              The Single-Stroke Bloom
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate">
            Built around three double-loaded brush petals and an unbroken
            calyx ribbon—available as crisp SVG marks for press, packaging, and
            collaborations.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Primary Emblem',
              note: 'Light surfaces · SVG',
              file: '/brand/logo-mark.svg',
              dark: false
            },
            {
              title: 'Inverse Emblem',
              note: 'Dark surfaces · SVG',
              file: '/brand/logo-mark-inverse.svg',
              dark: true
            },
            {
              title: 'Horizontal Lockup',
              note: 'Headers & press · SVG',
              file: '/brand/logo-horizontal.svg',
              dark: false
            },
            {
              title: 'Atelier Seal',
              note: 'Packaging & certificates · SVG',
              file: '/brand/logo-monogram-seal.svg',
              dark: false
            }
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between border border-hairline bg-white"
            >
              <div
                className={`flex h-44 items-center justify-center p-6 ${
                  item.dark ? 'bg-forest' : 'bg-canvas'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={studioAsset(item.file)}
                  alt={item.title}
                  className="max-h-28 w-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-hairline px-5 py-4">
                <div>
                  <p className="font-display text-xl text-forest">
                    {item.title}
                  </p>
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-slate">
                    {item.note}
                  </p>
                </div>
                <a
                  href={studioAsset(item.file)}
                  download
                  aria-label={`Download ${item.title} SVG`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-hairline text-forest transition hover:border-forest hover:bg-forest hover:text-canvas"
                >
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
