import { NextResponse } from 'next/server';
import { saveInquiry, type InquiryKind } from '@/lib/inquiries';

const ALLOWED_KINDS = new Set<InquiryKind>([
  'commission',
  'workshop',
  'collaboration'
]);

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const kind = String(body.kind ?? '') as InquiryKind;
    const category = String(body.category ?? '').trim();
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const notes = String(body.notes ?? '').trim();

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const stored = await saveInquiry({
      kind,
      category,
      title: body.title ? String(body.title).trim() : undefined,
      budgetTier: body.budgetTier ? String(body.budgetTier).trim() : undefined,
      preferredDate: body.preferredDate
        ? String(body.preferredDate).trim()
        : undefined,
      city: body.city ? String(body.city).trim() : undefined,
      seats: typeof body.seats === 'number' ? body.seats : undefined,
      name,
      email,
      contactHandle: body.contactHandle
        ? String(body.contactHandle).trim()
        : undefined,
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
      { status: 500 }
    );
  }
}
