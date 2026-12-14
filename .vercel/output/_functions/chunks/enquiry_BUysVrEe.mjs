import { mkdir, appendFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const siteConfig = {
  // [CONFIRM] Public surname: Richard K Franklin vs Richard K Yusuf
  name: "Richard K Franklin",
  shortName: "Richard Franklin",
  role: "Outbound corporate trainer and game-oriented learning specialist",
  // [CONFIRM] Domain, business address, reply time
  domain: "https://richardkfranklin.example",
  businessLocation: "Chennai, Tamil Nadu, India",
  serviceArea: "Chennai and across India",
  replyTime: "within one working day",
  // [CONFIRM] Phone, WhatsApp availability, email (keep Gmail or switch to domain email)
  phoneDisplay: "+91 84284 33995",
  phoneHref: "tel:+918428433995",
  whatsappHref: "https://wa.me/918428433995",
  whatsappConfirmed: true,
  email: "richsamyaero12@gmail.com",
  // [CONFIRM] Affiliation with Samy Jose Boxing & Fitness Academy (false = not shown)
  showAcademyAffiliation: false,
  academyAffiliationName: "Samy Jose Boxing & Fitness Academy",
  // [CONFIRM] Sequence of career story
  aboutOneLiner: "Trained as an aeronautical engineer, then in business. Now he gets teams on their feet.",
  // [CONFIRM] First-person signed note on /about
  signedNote: {
    confirmed: false,
    text: "Every session starts with a clear work problem and a task where the team has to rely on one another. The game brings behaviour into the open; the debrief turns it into something people can use back at their desk on Monday morning.",
    signature: "Richard K Franklin"
  },
  // [CONFIRM] Verified credentials (do not publish unverified NASM title)
  credentials: [
    {
      label: "Over 10 years of leadership experience and delivering training programmes",
      confirmed: true,
      note: "[CONFIRM] Clarify split between corporate leadership and training delivery"
    },
    {
      label: "Aeronautical Engineering graduate; MBA",
      confirmed: true,
      note: "[CONFIRM] Add institutions if desired"
    },
    {
      label: "Professional Trainer in Experiential Learning, IIPE Canada",
      confirmed: true,
      note: "[CONFIRM] Certificate number and year"
    },
    {
      label: "GOAL Facilitator",
      confirmed: true,
      note: "Game-Oriented Active Learning facilitator (not a proprietary method)"
    },
    {
      label: "NASM fitness certification",
      confirmed: false,
      note: "[CONFIRM] Exact certificate title before naming a specific credential"
    }
  ],
  // [CONFIRM] What follow-up Richard offers after a session
  engagementSteps: [
    {
      step: "01",
      title: "A short call about the team",
      detail: "Identify what is getting stuck at work, group size, location and any access needs."
    },
    {
      step: "02",
      title: "Programme design",
      detail: "Select or adapt tasks, constraints and debrief questions to match your goals."
    },
    {
      step: "03",
      title: "The session with debrief",
      detail: "Facilitated tasks indoors or outdoors, followed by honest reflection on what happened."
    },
    {
      step: "04",
      title: "Follow-up",
      detail: "Action commitments agreed at the close of the session, with a post-session check-in agreed upfront."
    }
  ],
  // Low-commitment profile PDF
  profilePdfHref: "/richard-k-franklin-profile.pdf",
  profilePdfLabel: "Get Richard's profile (PDF)",
  // Prototype slots flag (only enabled in explicit prototype builds, never in production)
  showPrototypeSlots: undefined                                            === "true"
};

const prerender = false;
const ALLOWED_PROGRAMMES = /* @__PURE__ */ new Set([
  "Develop leaders",
  "Build teams",
  "Customer teams",
  "Not sure"
]);
function cleanText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}
const POST = async ({ request, redirect }) => {
  try {
    const contentType = request.headers.get("content-type") || "";
    const accept = request.headers.get("accept") || "";
    const wantsJson = accept.includes("application/json") || contentType.includes("application/json");
    let body = {};
    if (contentType.includes("application/json")) {
      body = await request.json();
    } else if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    } else {
      return new Response(
        JSON.stringify({ ok: false, error: "Unsupported content type." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const honeypot = cleanText(body.website, 200);
    if (honeypot.length > 0) {
      return new Response(
        JSON.stringify({
          ok: true,
          message: `Thank you. Your enquiry has arrived and Richard will reply ${siteConfig.replyTime}.`
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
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
    const fieldErrors = {};
    if (name.length < 2) {
      fieldErrors.name = "Please enter your name.";
    }
    if (organisation.length < 2) {
      fieldErrors.organisation = "Please enter your organisation name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    const digitCount = phone.replace(/[^\d]/g, "").length;
    if (digitCount < 8 || digitCount > 15) {
      fieldErrors.phone = "Please enter a valid contact number (e.g. +91 98...).";
    }
    if (!ALLOWED_PROGRAMMES.has(programme)) {
      fieldErrors.programme = "Please select a programme of interest.";
    }
    if (Object.keys(fieldErrors).length > 0) {
      return new Response(
        JSON.stringify({ ok: false, fieldErrors }),
        { status: 422, headers: { "Content-Type": "application/json" } }
      );
    }
    const record = {
      id: `enq_${Date.now()}`,
      receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
      name,
      organisation,
      email,
      phone,
      programme,
      challenge,
      teamSize,
      preferredMonth
    };
    const storePath = process.env.ENQUIRY_STORE_PATH || join(process.cwd(), "data", "enquiries.jsonl");
    await mkdir(dirname(storePath), { recursive: true });
    await appendFile(storePath, `${JSON.stringify(record)}
`, "utf8");
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || siteConfig.email;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL;
    if (resendKey && fromEmail) {
      const emailText = [
        `New training enquiry from ${name} (${organisation})`,
        `Programme: ${programme}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Team size: ${teamSize || "Not specified"}`,
        `Preferred month: ${preferredMonth || "Not specified"}`,
        `Challenge: ${challenge || "Not specified"}`,
        `Record ID: ${record.id}`
      ].join("\n");
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Training enquiry: ${organisation} (${programme})`,
          text: emailText
        })
      });
      if (!emailRes.ok) {
        console.error("Resend delivery failed:", await emailRes.text());
      }
    }
    console.info(`[enquiry] stored ${record.id} for ${organisation} (${programme})`);
    if (!wantsJson) {
      return redirect("/contact?sent=1#enquiry-form-section", 303);
    }
    return new Response(
      JSON.stringify({
        ok: true,
        id: record.id,
        message: `Thank you, ${name}. Your enquiry has arrived and Richard will reply ${siteConfig.replyTime}.`
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Server could not process the enquiry."
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
