import type { APIRoute } from 'astro';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { siteConfig } from '../../data/siteConfig';

export const prerender = false;

const ALLOWED_PROGRAMMES = new Set([
  'Develop leaders',
  'Build teams',
  'Customer teams',
  'Not sure',
]);

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request, redirect }) => {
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
        JSON.stringify({ ok: false, error: 'Unsupported content type.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Honeypot check: if filled by a bot, return 200 without storing or emailing
    const honeypot = cleanText(body.website, 200);
    if (honeypot.length > 0) {
      return new Response(
        JSON.stringify({
          ok: true,
          message: `Thank you. Your enquiry has arrived and Richard will reply ${siteConfig.replyTime}.`,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const name = cleanText(body.name, 140);
    const organisation = cleanText(body.organisation, 180);
    const email = cleanText(body.email, 200);
    const phone = cleanText(body.phone, 40);
    const programme = cleanText(body.programme, 80);
    const challenge = cleanText(body.challenge, 1200);
    const teamSize = cleanText(body.teamSize, 80);
    const preferredMonth = cleanText(body.preferredMonth, 80);

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name.';
    }
    if (organisation.length < 2) {
      fieldErrors.organisation = 'Please enter your organisation name.';
    }
    // Accept free-mail domains (gmail.com, etc.) — check valid email syntax only
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    const digitCount = phone.replace(/[^\d]/g, '').length;
    if (digitCount < 8 || digitCount > 15) {
      fieldErrors.phone = 'Please enter a valid contact number (e.g. +91 98...).';
    }
    if (!ALLOWED_PROGRAMMES.has(programme)) {
      fieldErrors.programme = 'Please select a programme of interest.';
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
      programme,
      challenge,
      teamSize,
      preferredMonth,
    };

    // 1. Store copy locally in data/enquiries.jsonl
    const storePath = process.env.ENQUIRY_STORE_PATH || join(process.cwd(), 'data', 'enquiries.jsonl');
    await mkdir(dirname(storePath), { recursive: true });
    await appendFile(storePath, `${JSON.stringify(record)}\n`, 'utf8');

    // 2. Optional email delivery via Resend API when configured
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || siteConfig.email;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

    if (resendKey && fromEmail) {
      const emailText = [
        `New training enquiry from ${name} (${organisation})`,
        `Programme: ${programme}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Team size: ${teamSize || 'Not specified'}`,
        `Preferred month: ${preferredMonth || 'Not specified'}`,
        `Challenge: ${challenge || 'Not specified'}`,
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
          subject: `Training enquiry: ${organisation} (${programme})`,
          text: emailText,
        }),
      });

      if (!emailRes.ok) {
        console.error('Resend delivery failed:', await emailRes.text());
      }
    }

    console.info(`[enquiry] stored ${record.id} for ${organisation} (${programme})`);

    if (!wantsJson) {
      return redirect('/contact?sent=1#enquiry-form-section', 303);
    }

    return new Response(
      JSON.stringify({
        ok: true,
        id: record.id,
        message: `Thank you, ${name}. Your enquiry has arrived and Richard will reply ${siteConfig.replyTime}.`,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Enquiry submission error:', err);
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Server could not process the enquiry.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
