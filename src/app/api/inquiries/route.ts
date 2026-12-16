import { NextResponse } from 'next/server';
import { saveInquiry, type InquiryKind } from '@/lib/inquiries';

const ALLOWED_KINDS = new Set<InquiryKind>([
  'commission',
  'workshop',
  'collaboration'
]);

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const ipHits = new Map<string, number[]>();

function cleanLine(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\r\n\t\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, maxLen);
}

function getClientKey(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'local';
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(key, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(key, recent);
  if (ipHits.size > 5000) ipHits.clear();
  return false;
}

export async function POST(req: Request) {
  try {
    const contentLength = Number(req.headers.get('content-length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    if (isRateLimited(getClientKey(req))) {
      return NextResponse.json(
        { ok: false, error: 'Too many inquiries sent recently. Please try again shortly.' },
        { status: 429 }
      );
    }

    const rawText = await req.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText) as Record<string, unknown>;

    // Honeypot check: automated bots filling hidden field get rejected cleanly.
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: 'Invalid submission.' },
        { status: 400 }
      );
    }

    const kind = cleanLine(body.kind, 32) as InquiryKind;
    const category = cleanLine(body.category, 80);
    const name = cleanLine(body.name, 120);
    const email = cleanLine(body.email, 254);
    const notes = cleanText(body.notes, 2500);

    if (!ALLOWED_KINDS.has(kind)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid inquiry type.' },
        { status: 400 }
      );
    }
    if (!category || !name || !email || !notes) {
      return NextResponse.json(
        { ok: false, error: 'Please complete all required fields.' },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    let seats: number | undefined;
    if (body.seats !== undefined && body.seats !== null) {
      const n = Number(body.seats);
      if (!Number.isInteger(n) || n < 1 || n > 50) {
        return NextResponse.json(
          { ok: false, error: 'Seats must be between 1 and 50.' },
          { status: 400 }
        );
      }
      seats = n;
    }

    const stored = await saveInquiry({
      kind,
      category,
      title: cleanLine(body.title, 160) || undefined,
      budgetTier: cleanLine(body.budgetTier, 80) || undefined,
      preferredDate: cleanLine(body.preferredDate, 120) || undefined,
      city: cleanLine(body.city, 80) || undefined,
      seats,
      name,
      email,
      contactHandle: cleanLine(body.contactHandle, 120) || undefined,
      notes
    });

    return NextResponse.json({
      ok: true,
      referenceCode: stored.referenceCode,
      storage: stored.storage
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to record inquiry right now.' },
      { status: 400 }
    );
  }
}
