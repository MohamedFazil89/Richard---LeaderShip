# Handover & `[CONFIRM]` Checklist — Richard K Franklin Website

Project root: `g:\Richard - website\site`  
Stack: Astro 7 (`output: "static"` + `@astrojs/node` standalone adapter for `/api/enquiry`), self-hosted Archivo & Source Sans 3 fonts (`@fontsource-variable/*` and `@fontsource/*`), Sharp responsive AVIF/WebP image pipeline, `@astrojs/sitemap`.

---

## 1. `[CONFIRM]` Items Status

Every item marked `[CONFIRM]` in `Richard_Website_Build_Prompt.md` has a single-point data slot ready to edit before final publication:

| Item | Current Slot / Behaviour | Status | Where to Edit |
|---|---|---|---|
| **Public surname** (`Franklin` vs `Yusuf`) | Set to `Richard K Franklin` | Pending owner confirmation | `src/data/siteConfig.ts` (`name`, `shortName`, `signedNote.signature`) |
| **Phone, WhatsApp, Email** | `+91 84284 33995`, WhatsApp enabled (`https://wa.me/918428433995`), `richsamyaero12@gmail.com` | Pending owner confirmation | `src/data/siteConfig.ts` (`phoneDisplay`, `phoneHref`, `whatsappConfirmed`, `email`) |
| **Domain, business address, service area, reply time** | Domain `https://richardkfranklin.example`, location `Chennai, Tamil Nadu, India`, service area `Chennai and across India`, reply time `within one working day` | Pending owner confirmation | `src/data/siteConfig.ts`, `astro.config.mjs` (`siteUrl`), `public/robots.txt` |
| **NASM exact credential title** | Worded conservatively as `NASM fitness certification` (does **not** publish `"Certified Strength Conditioning Coach"`) | Pending certificate check | `src/data/siteConfig.ts` (`credentials`) |
| **IIPE year, degree institutions, "10+ years" scope** | Listed as verified summary items; no unverified years or institution names added | Pending owner confirmation | `src/data/siteConfig.ts` (`credentials`) |
| **Samy Jose Boxing & Fitness Academy affiliation** | `showAcademyAffiliation: false` (hidden until confirmed) | Pending owner confirmation | `src/data/siteConfig.ts` (`showAcademyAffiliation`) |
| **Career sequence one-liner** | `"Trained as an aeronautical engineer, then in business. Now he gets teams on their feet."` | Pending owner confirmation | `src/data/siteConfig.ts` (`aboutOneLiner`) |
| **First-person signed note on `/about`** | Slot built on `/about` (`signedNote.confirmed: false`, editable draft text) | Pending owner wording | `src/data/siteConfig.ts` (`signedNote`) |
| **Follow-up offered after sessions** | Step 04 states action commitments and an agreed post-session check-in | Pending owner confirmation | `src/data/siteConfig.ts` (`engagementSteps`) |
| **Decoded strip rows & task-to-workplace links** | 3 tasks (`Holed sheet`, `Balloon structure`, `Loop walk`) with illustrative readings | Pending owner confirmation | `src/data/programmes.ts` (`decodedTasks`) |
| **Residential offsite & Spaced series formats** | `confirmed: false` for both (only `Half day, indoor` and `Full-day outbound` render) | Pending owner confirmation | `src/data/programmes.ts` (`deliveryFormats`) |
| **Fitness adaptation, access needs, pricing FAQ** | Built in `commonFaqs` and `/about` (`roles can be adapted`, `quoted after a short call`) | Pending owner confirmation | `src/data/programmes.ts`, `src/pages/about.astro` |
| **Client logos (14 organisations)** | Ordered with `Grundfos`, `Philips`, `Fuji Electric`, `HDFC` first; all set to `approved: false` so section stays hidden | Pending written permission | `src/data/organisations.ts` |
| **Participant testimonials (4 verbatim quotes)** | `Vinoli.V` and `Madhu naidu` shown on Home (`featuredOnHome: true`); `Mohamed Fazil n` set to `consentConfirmed: false` (`featuredOnHome: false`) | Pending event, org, trainer & name consent | `src/data/testimonials.ts` (`participantQuotes`) |
| **Buyer testimonials** | Excluded from production builds; prototype-only slots controlled by `PUBLIC_SHOW_PROTOTYPE_SLOTS=true` | To be collected from HR/business buyers | `src/data/testimonials.ts` (`prototypeBuyerSlots`) |
| **Photo ownership, participant consent, high-res originals** | Uses supplied images; `secondary-talk-cropped.jpg` crops excess floor; `hero-cutout.png` awaiting original high-res photo | Pending consent & originals | `src/assets/images/` |
| **Updated & verified Profile PDF** | Clean 1-page verified summary generated at `public/richard-k-franklin-profile.pdf` | Ready; replace with final PDF if needed | `public/richard-k-franklin-profile.pdf` |
| **Privacy notice legal review** | Plain DPDP 2025-aware notice built at `/privacy` and beside the form | Pending qualified adviser review | `src/pages/privacy.astro`, `src/components/EnquirySection.astro` |

---

## 2. Commands & Verification

```powershell
# Development server
npm run dev

# Production build (builds static pages + /api/enquiry + runs placeholder/forbidden-copy check)
npm run build

# Prototype build (renders [FICTIONAL PLACEHOLDER ...] buyer slots for layout review only)
npm run build:prototype

# Start production server (serves dist/client + POST /api/enquiry)
npm run preview
```

### Environment Variables for Production Email Delivery
By default, `POST /api/enquiry` validates inputs server-side (accepting free-mail addresses and `+91` numbers, rejecting honeypot spam), stores a JSONL record in `data/enquiries.jsonl` (or `ENQUIRY_STORE_PATH`), and returns a confirmation message.

To enable email delivery via Resend in production, set:
- `RESEND_API_KEY`
- `ENQUIRY_FROM_EMAIL` (verified sender address)
- `ENQUIRY_TO_EMAIL` (defaults to `richsamyaero12@gmail.com`)
- `SITE_URL` (production domain, e.g. `https://yourdomain.com`)
