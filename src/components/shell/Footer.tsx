'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { useStudio } from './StudioContext';

export default function Footer() {
  const { openInquiry } = useStudio();

  return (
    <footer className="border-t border-hairline bg-forest text-canvas">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-canvas/65">
            Imagination Unbounded · Pune &amp; Hyderabad
          </p>
          <p className="mt-4 font-display text-3xl leading-snug md:text-4xl">
            Botanical gouache originals, heirloom commissions &amp; intimate
            studio workshops.
          </p>
          <button
            type="button"
            onClick={() =>
              openInquiry({
                kind: 'commission',
                category: 'Studio Consultation',
                title: 'Book a Studio Consultation'
              })
            }
            className="mt-7 inline-flex items-center border border-canvas/40 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:border-canvas hover:bg-canvas hover:text-forest"
          >
            Request Private Brief
          </button>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-canvas/60">
            Offerings
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-canvas/85">
            <li>
              <Link href="/works" className="hover:text-white">
                Flagship Works &amp; Editions
              </Link>
            </li>
            <li>
              <Link href="/commissions" className="hover:text-white">
                Bespoke Commissions
              </Link>
            </li>
            <li>
              <Link href="/workshops" className="hover:text-white">
                City Workshops &amp; Retreats
              </Link>
            </li>
            <li>
              <Link href="/collaborations" className="hover:text-white">
                Brand Partnerships
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-white">
                About Neha
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-canvas/60">
            Direct Desk
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-canvas/85">
            <li>
              <a
                href="mailto:hello@imaginationunbounded.in"
                className="hover:text-white"
              >
                hello@imaginationunbounded.in
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/imagination_unbounded"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram · @imagination_unbounded
              </a>
            </li>
            <li className="text-canvas/65">
              Shipping pan-India &amp; worldwide · Studios in Pune &amp; Hyderabad
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-canvas/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-canvas/60">
          <span>© {new Date().getFullYear()} Imagination Unbounded</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-canvas/75 transition hover:text-white"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
