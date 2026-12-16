import 'server-only';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import postgres from 'postgres';

export type InquiryKind = 'commission' | 'workshop' | 'collaboration';

export interface InquiryInput {
  kind: InquiryKind;
  category: string;
  title?: string;
  budgetTier?: string;
  preferredDate?: string;
  city?: string;
  seats?: number;
  name: string;
  email: string;
  contactHandle?: string;
  notes: string;
}

export interface StoredInquiry extends InquiryInput {
  id: string;
  referenceCode: string;
  createdAt: string;
  storage: 'postgres' | 'local';
}

const LOCAL_DIR = resolve(process.cwd(), '.data');
const LOCAL_FILE = resolve(LOCAL_DIR, 'inquiries.json');

let pgClient: ReturnType<typeof postgres> | null = null;
let tableReady = false;
let localWriteQueue: Promise<void> = Promise.resolve();

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pgClient) {
    pgClient = postgres(url, { max: 5, connect_timeout: 3, onnotice: () => {} });
  }
  return pgClient;
}

async function ensureTable(sql: ReturnType<typeof postgres>) {
  if (tableReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS studio_inquiries (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      reference_code text NOT NULL UNIQUE,
      kind text NOT NULL,
      category text NOT NULL,
      title text,
      budget_tier text,
      preferred_date text,
      city text,
      seats integer,
      name text NOT NULL,
      email text NOT NULL,
      contact_handle text,
      notes text NOT NULL,
      status text NOT NULL DEFAULT 'new',
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  tableReady = true;
}

function makeReferenceCode(kind: InquiryKind): string {
  const prefix = kind === 'commission' ? 'COM' : kind === 'workshop' ? 'WKS' : 'COL';
  const token = randomBytes(3).toString('hex').toUpperCase();
  return `IU-${prefix}-${token}`;
}

export async function saveInquiry(input: InquiryInput): Promise<StoredInquiry> {
  const referenceCode = makeReferenceCode(input.kind);
  const createdAt = new Date().toISOString();

  const sql = getSql();
  if (sql) {
    try {
      await ensureTable(sql);
      const rows = await sql<{ id: string }[]>`
        INSERT INTO studio_inquiries (
          reference_code, kind, category, title, budget_tier,
          preferred_date, city, seats, name, email, contact_handle, notes
        ) VALUES (
          ${referenceCode},
          ${input.kind},
          ${input.category},
          ${input.title ?? null},
          ${input.budgetTier ?? null},
          ${input.preferredDate ?? null},
          ${input.city ?? null},
          ${input.seats ?? null},
          ${input.name},
          ${input.email},
          ${input.contactHandle ?? null},
          ${input.notes}
        )
        RETURNING id
      `;
      return {
        ...input,
        id: rows[0]?.id ?? referenceCode,
        referenceCode,
        createdAt,
        storage: 'postgres'
      };
    } catch {
      // Fall through to local file persistence if Postgres isn't reachable.
    }
  }

  const record: StoredInquiry = {
    ...input,
    id: randomUUID(),
    referenceCode,
    createdAt,
    storage: 'local'
  };

  localWriteQueue = localWriteQueue.then(async () => {
    await mkdir(LOCAL_DIR, { recursive: true, mode: 0o700 });
    let existing: StoredInquiry[] = [];
    try {
      const raw = await readFile(LOCAL_FILE, 'utf-8');
      existing = JSON.parse(raw) as StoredInquiry[];
    } catch {
      existing = [];
    }
    existing.unshift(record);
    await writeFile(LOCAL_FILE, JSON.stringify(existing.slice(0, 500), null, 2), {
      mode: 0o600
    });
  });

  await localWriteQueue;
  return record;
}
