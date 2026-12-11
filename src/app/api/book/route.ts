import { NextResponse } from 'next/server';

interface BookPayload {
  _service: string | null;
  _budget: string | null;
  _pages: string | null;
  _quickness: string | null;
  first: string;
  phone: string;
  email: string;
  company: string;
  websiteUrl: string;
  message: string;
  _trap?: string;
}

const REQUIRED_KEYS: (keyof BookPayload)[] = [
  '_service',
  '_budget',
  '_pages',
  '_quickness',
  'first',
  'phone',
  'company',
];

export async function POST(request: Request) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Google Sheets webhook is not configured. Set GOOGLE_SHEETS_WEBHOOK_URL in .env.local.' },
      { status: 503 },
    );
  }

  let body: BookPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  // Silently ignore bot submissions that fill the hidden honeypot field
  if (typeof body._trap === 'string' && body._trap.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const missing = REQUIRED_KEYS.filter((key) => {
    const value = body[key];
    return typeof value !== 'string' || value.trim().length === 0;
  });

  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(', ')}` },
      { status: 400 },
    );
  }

  const rowPayload = {
    submittedAt: new Date().toISOString(),
    service: body._service?.trim(),
    budget: body._budget?.trim(),
    pages: body._pages?.trim(),
    quickness: body._quickness?.trim(),
    name: body.first.trim(),
    phone: body.phone.trim(),
    email: (body.email || '').trim(),
    company: body.company.trim(),
    websiteUrl: (body.websiteUrl || '').trim(),
    message: (body.message || '').trim(),
  };

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rowPayload),
      redirect: 'follow',
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Google Sheets webhook returned status ${upstream.status}.` },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Could not reach the Google Sheets webhook. Please try again later.' },
      { status: 502 },
    );
  }
}
