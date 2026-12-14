import type { APIRoute } from 'astro';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { loadAllContent } from '../../lib/content';

export const prerender = false;

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const { site, contactForm } = loadAllContent();
  const allowedInterests = new Set(contactForm.interestOptions.map((option) => option.value));

  try {
    const contentType = request.headers.get('content-type') || '';
    const accept = request.headers.get('accept') || '';
    const wantsJson = accept.includes('application/json') || contentType.includes('application/json');
    let body: Record<string, unknown> = {};

    if (contentType.includes('application/json')) {
      body = (await request.json()) as Record<string, unknown>;
    } else if (
      contentType.includes('application/x-www-form-urlencoded') ||
      contentType.includes('multipart/form-data')
    ) {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    } else {
      return new Response(
        JSON.stringify({ ok: false, error: contactForm.serverError }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Honeypot spam field: silent 200 without storing or sending
    const honeypot = cleanText(body.website, 200);
    if (honeypot.length > 0) {
      return new Response(
        JSON.stringify({
          ok: true,
          message: contactForm.successMessage,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const name = cleanText(body.name, 140);
    const organisation = cleanText(body.organisation, 180);
    const email = cleanText(body.email, 200);
    const phone = cleanText(body.phone, 40);
    const interest = cleanText(body.interest, 80);
    const message = cleanText(body.message, 1200);
    const teamSize = cleanText(body.teamSize, 80);
    const preferredMonth = cleanText(body.preferredMonth, 80);

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = contactForm.fieldErrors.name;
    }
    if (organisation.length < 2) {
      fieldErrors.organisation = contactForm.fieldErrors.organisation;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = contactForm.fieldErrors.email;
    }
    const digitCount = phone.replace(/[^\d]/g, '').length;
    if (digitCount < 8 || digitCount > 15) {
      fieldErrors.phone = contactForm.fieldErrors.phone;
    }
    if (!allowedInterests.has(interest)) {
      fieldErrors.interest = contactForm.fieldErrors.interest;
    }

    if (Object.keys(fieldErrors).length > 0) {
      return new Response(
        JSON.stringify({ ok: false, fieldErrors }),
        { status: 422, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const record = {
      id: `enq_${Date.now()}`,
      receivedAt: new Date().toISOString(),
      name,
      organisation,
      email,
      phone,
      interest,
      message,
      teamSize,
      preferredMonth,
    };

    const storePath = process.env.ENQUIRY_STORE_PATH || join(process.cwd(), 'data', 'enquiries.jsonl');
    await mkdir(dirname(storePath), { recursive: true });
    await appendFile(storePath, `${JSON.stringify(record)}\n`, 'utf8');

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || site.contact.email;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

    if (resendKey && fromEmail) {
      const emailText = [
        `New training enquiry from ${name} (${organisation})`,
        `Interest: ${interest}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Team size: ${teamSize || 'Not specified'}`,
        `Preferred month: ${preferredMonth || 'Not specified'}`,
        `Message: ${message || 'Not specified'}`,
        `Record ID: ${record.id}`,
      ].join('\n');

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Session enquiry: ${organisation} (${interest})`,
          text: emailText,
        }),
      });

      if (!emailRes.ok) {
        console.error('Resend delivery failed:', await emailRes.text());
      }
    }

    if (!wantsJson) {
      return redirect('/?sent=1#contact', 303);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        id: record.id,
        message: contactForm.successMessage,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Enquiry error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: contactForm.serverError }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
