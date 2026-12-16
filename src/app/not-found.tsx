import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-28 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cobalt">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-display text-5xl text-forest">
        This studio room is empty.
      </h1>
      <p className="mt-4 text-base text-slate">
        Return to the flagship showcase or explore upcoming workshops.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-forest px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-canvas transition hover:bg-cobalt"
      >
        Back to Atelier Home <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
