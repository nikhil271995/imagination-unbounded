'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useStudio } from './StudioContext';

const NAV_LINKS = [
  { href: '/works', label: 'Works & Editions' },
  { href: '/commissions', label: 'Commissions' },
  { href: '/workshops', label: 'Workshops' },
  { href: '/collaborations', label: 'Collaborations' },
  { href: '/studio', label: 'The Studio' }
];

export default function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currency, setCurrency, openInquiry } = useStudio();

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="flex items-baseline gap-3 text-forest"
          aria-label="Imagination Unbounded — Home"
        >
          <span className="font-display text-2xl tracking-tight md:text-[1.75rem]">
            Imagination <em className="italic text-cobalt">Unbounded</em>
          </span>
          <span className="hidden font-mono text-[0.625rem] uppercase tracking-[0.2em] text-slate lg:inline">
            Maison · Neha
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.14em] transition ${
                  active ? 'text-cobalt' : 'text-slate hover:text-forest'
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-cobalt" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Currency selector"
            className="hidden items-center border border-hairline bg-white sm:flex"
          >
            {(['INR', 'USD'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`px-2.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition ${
                  currency === c
                    ? 'bg-forest text-canvas'
                    : 'text-slate hover:text-forest'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              openInquiry({
                kind: 'commission',
                category: 'Bespoke Commission',
                title: 'Start a Commission'
              })
            }
            className="hidden bg-forest px-4 py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-canvas transition hover:bg-cobalt sm:inline-flex"
          >
            Commission
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-white text-forest lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-hairline bg-canvas px-6 py-6 lg:hidden">
          <ul className="space-y-4">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block font-display text-2xl ${
                      active ? 'text-cobalt' : 'text-forest'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-hairline pt-5">
            <div className="flex items-center border border-hairline bg-white">
              {(['INR', 'USD'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-3 py-1.5 font-mono text-xs ${
                    currency === c ? 'bg-forest text-canvas' : 'text-slate'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openInquiry({
                  kind: 'commission',
                  category: 'Bespoke Commission',
                  title: 'Start a Commission'
                });
              }}
              className="bg-forest px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-canvas"
            >
              Commission
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
