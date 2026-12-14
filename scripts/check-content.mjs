import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

const contentDir = join(process.cwd(), 'src', 'content');
const allowPlaceholders = process.env.ALLOW_PLACEHOLDERS === 'true';

function loadJson(filename, schema) {
  const path = join(contentDir, filename);
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    console.error(`ERROR in src/content/${filename}: ${err.message}`);
    process.exit(1);
  }
  const res = schema.safeParse(parsed);
  if (!res.success) {
    console.error(`Validation failed in src/content/${filename}:`);
    for (const issue of res.error.issues) {
      console.error(`  - field "${issue.path.join('.') || '(root)'}": ${issue.message}`);
    }
    process.exit(1);
  }
  return res.data;
}

const site = loadJson(
  'site.json',
  z.object({
    name: z.string().min(1),
    nav: z.array(z.tuple([z.string(), z.string()])).min(1),
    hero: z.object({
      headline: z.string().min(1),
      sub: z.string().min(1),
      primary: z.string().min(1),
      secondary: z.string().min(1),
      video: z.string().min(1),
      videoPoster: z.string().min(1),
      videoFallback: z.string().min(1),
      videoReadyLabel: z.string().min(1),
      imageDescription: z.string().min(1),
      experienceYears: z.number().int().positive(),
      experienceLabel: z.string().min(1),
    }),
    clients: z.object({
      accessibleLabel: z.string().min(1),
    }),
    play: z.object({
      heading: z.string().min(1),
      intro: z.string().min(1),
      ctaMessage: z.string().min(1),
    }),
    contact: z.object({
      phone: z.string().min(1),
      email: z.string().email(),
      whatsapp: z.string().min(6),
      confirmed: z.boolean(),
    }),
    closing: z.string().min(1),
  })
);

const about = loadJson(
  'about.json',
  z.object({
    text: z.string().min(1),
    stats: z.array(z.object({ value: z.number(), suffix: z.string(), label: z.string().min(1) })).min(1),
    credentials: z.array(z.object({ title: z.string().min(1), confirm: z.boolean() })).min(1),
  })
);

const pillars = loadJson(
  'pillars.json',
  z.array(z.object({ id: z.string().min(1), title: z.string().min(1), line: z.string().min(1), atWork: z.string().min(1), image: z.string().min(1), imageWidth: z.number().int().positive(), imageHeight: z.number().int().positive() })).min(1)
);

const audience = loadJson(
  'audience.json',
  z.array(z.object({ who: z.string().min(1), pain: z.string().min(1), give: z.string().min(1) })).min(1)
);

const clients = loadJson(
  'clients.json',
  z.array(z.object({ name: z.string().min(1), logo: z.string().min(1), logoWidth: z.number().int().positive(), logoHeight: z.number().int().positive(), show: z.boolean() })).min(1)
);

const skills = loadJson(
  'skills.json',
  z.array(z.object({ group: z.string().min(1), items: z.array(z.string().min(1)).min(1) })).min(1)
);

const sampleTasks = loadJson(
  'sample-tasks.json',
  z.array(z.object({ id: z.string().min(1), title: z.string().min(1), pillar: z.enum(['leadership', 'team', 'wellness']), summary: z.string().min(1), builds: z.string().min(1), image: z.string().min(1), imageWidth: z.number().int().positive(), imageHeight: z.number().int().positive(), confirm: z.boolean() })).min(1)
);

const gameUiSchema = z.object({
          startLabel: z.string().min(1),
          pauseLabel: z.string().min(1),
          resumeLabel: z.string().min(1),
          callLabel: z.string().min(1),
          replayLabel: z.string().min(1),
          anotherLabel: z.string().min(1),
          gamePickerLabel: z.string().min(1),
          continueLabel: z.string().min(1),
          guideSkipLabel: z.string().min(1),
          howToTitle: z.string().min(1),
          howToSteps: z.array(z.string().min(1)).length(3),
          walkthroughTitle: z.string().min(1),
          walkthroughSteps: z.array(z.object({ icon: z.enum(['move', 'tilt', 'call']), title: z.string().min(1), body: z.string().min(1) })).length(3),
          youLabel: z.string().min(1),
          targetLabel: z.string().min(1),
          joinedTeamLabel: z.string().min(1),
          secondsLeftLabel: z.string().min(1),
          statusLabel: z.string().min(1),
          uncoordinatedStatus: z.string().min(1),
          coordinatedStatus: z.string().min(1),
          startAnnouncement: z.string().min(1),
          callAnnouncement: z.string().min(1),
          callOffAnnouncement: z.string().min(1),
          pauseAnnouncement: z.string().min(1),
          resumeAnnouncement: z.string().min(1),
          finishAnnouncement: z.string().min(1),
          dpadLabel: z.string().min(1),
          moveUpLabel: z.string().min(1),
          moveDownLabel: z.string().min(1),
          moveLeftLabel: z.string().min(1),
          moveRightLabel: z.string().min(1),
          debriefTitle: z.string().min(1),
          happenedLabel: z.string().min(1),
          askLabel: z.string().min(1),
          atWorkLabel: z.string().min(1),
          teamCtaLabel: z.string().min(1),
          emailSubjectPrefix: z.string().min(1),
          planFirstLabel: z.string().optional(),
          startNowLabel: z.string().optional(),
          placePieceLabel: z.string().optional(),
          rhythmTapLabel: z.string().optional(),
          holdLabel: z.string().optional(),
          actionAnnouncement: z.string().optional(),
        });

const games = loadJson(
  'games.json',
  z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      mechanic: z.enum(['balance', 'sequence', 'rhythm', 'hold']),
      hook: z.string().min(1),
      controls: z.string().min(1),
      durationSec: z.number().int().positive(),
      debrief: z.object({ happened: z.string().min(1), ask: z.string().min(1), atWork: z.string().min(1) }),
      ui: gameUiSchema.optional(),
      uiOverrides: gameUiSchema.partial().optional(),
      confirm: z.boolean(),
    })
  ).min(1)
);

const formats = loadJson(
  'formats.json',
  z.array(z.object({ title: z.string().min(1), length: z.string().min(1), bestFor: z.string().min(1), steps: z.array(z.string().min(1)).min(1), confirm: z.boolean() })).min(1)
);

const reviews = loadJson(
  'reviews.json',
  z.array(z.object({
    id: z.string().min(1),
    quote: z.string().min(1),
    name: z.string().min(1),
    role: z.string().min(1),
    company: z.string(),
    isPlaceholder: z.boolean(),
    consentConfirmed: z.boolean().optional(),
    title: z.string().min(1).optional(),
    rating: z.number().int().min(1).max(5).optional(),
    relativeTime: z.string().min(1).optional(),
  })).min(1)
);

const faqs = loadJson(
  'faqs.json',
  z.array(z.object({ q: z.string().min(1), a: z.string().min(1), confirm: z.boolean() })).min(1)
);

const sections = loadJson(
  'sections.json',
  z.object({
    programs: z.object({ heading: z.string().min(1), intro: z.string().min(1), atWorkLabel: z.string().min(1) }),
    audience: z.object({ heading: z.string().min(1), intro: z.string().min(1), problemLabel: z.string().min(1), whatILabel: z.string().min(1), contactLabel: z.string().min(1) }),
    tasks: z.object({ heading: z.string().min(1), intro: z.string().min(1), filterLabel: z.string().min(1), allLabel: z.string().min(1), leadershipLabel: z.string().min(1), teamLabel: z.string().min(1), wellnessLabel: z.string().min(1), buildsLabel: z.string().min(1) }),
    skills: z.object({ heading: z.string().min(1), intro: z.string().min(1) }),
    formats: z.object({ heading: z.string().min(1), intro: z.string().min(1), stepsLabel: z.string().min(1), bestForLabel: z.string().min(1) }),
    about: z.object({ heading: z.string().min(1), credentialsLabel: z.string().min(1), imageAlt: z.string().min(1) }),
    reviews: z.object({ heading: z.string().min(1), intro: z.string().min(1), accessibleLabel: z.string().min(1), badgeLabel: z.string().min(1), ratingLabel: z.string().min(1) }),
    faq: z.object({ heading: z.string().min(1), intro: z.string().min(1) }),
    contact: z.object({ heading: z.string().min(1), intro: z.string().min(1), callLabel: z.string().min(1), whatsappLabel: z.string().min(1), emailLabel: z.string().min(1), privacyNote: z.string().min(1), privacyLinkLabel: z.string().min(1) }),
    ui: z.object({ planSessionLabel: z.string().min(1), menuLabel: z.string().min(1), closeLabel: z.string().min(1), closeMenuLabel: z.string().min(1), themeSwitchLabel: z.string().min(1), themeSwitchPrefix: z.string().min(1), lightThemeLabel: z.string().min(1), darkThemeLabel: z.string().min(1), primaryNavLabel: z.string().min(1), mobileNavLabel: z.string().min(1), footerNavLabel: z.string().min(1), footerContactLabel: z.string().min(1), privacyLabel: z.string().min(1), privacyNoticeLabel: z.string().min(1), skipLinkLabel: z.string().min(1), previewLabel: z.string().min(1), previewDescription: z.string().min(1) }),
  })
);

const contactForm = loadJson(
  'contact-form.json',
  z.object({
    nameLabel: z.string().min(1),
    organisationLabel: z.string().min(1),
    emailLabel: z.string().min(1),
    phoneLabel: z.string().min(1),
    interestLabel: z.string().min(1),
    messageLabel: z.string().min(1),
    teamSizeLabel: z.string().min(1),
    preferredMonthLabel: z.string().min(1),
    optionalLabel: z.string().min(1),
    requiredNote: z.string().min(1),
    interestPlaceholder: z.string().min(1),
    interestOptions: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(1),
    submitLabel: z.string().min(1),
    sendingLabel: z.string().min(1),
    successMessage: z.string().min(1),
    errorMessage: z.string().min(1),
    privacyNote: z.string().min(1),
    privacyLinkLabel: z.string().min(1),
    honeypotLabel: z.string().min(1),
    fieldErrors: z.object({ name: z.string().min(1), organisation: z.string().min(1), email: z.string().min(1), phone: z.string().min(1), interest: z.string().min(1) }),
    serverError: z.string().min(1),
  })
);

const privacy = loadJson(
  'privacy.json',
  z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    whoHeading: z.string().min(1),
    whoIntro: z.string().min(1),
    emailLabel: z.string().min(1),
    phoneLabel: z.string().min(1),
    whatHeading: z.string().min(1),
    whatIntro: z.string().min(1),
    deleteHeading: z.string().min(1),
    deleteIntro: z.string().min(1),
  })
);

const warnings = [];
about.credentials.forEach((c) => c.confirm && warnings.push(`about.json -> credential "${c.title}" (confirm: true)`));
sampleTasks.forEach((t) => t.confirm && warnings.push(`sample-tasks.json -> "${t.title}" (confirm: true)`));
games.forEach((g) => g.confirm && warnings.push(`games.json -> "${g.title}" (confirm: true)`));
formats.forEach((f) => f.confirm && warnings.push(`formats.json -> "${f.title}" (confirm: true)`));
faqs.forEach((q) => q.confirm && warnings.push(`faqs.json -> "${q.q}" (confirm: true)`));

if (warnings.length > 0) {
  console.warn(`\n[check:content] Items flagged with confirm: true (${warnings.length}):`);
  for (const w of warnings) console.warn(`  - ${w}`);
}

const blockers = [];
if (!site.contact.confirmed) {
  blockers.push('site.json -> contact.confirmed is false');
}
for (const r of reviews) {
  if (r.isPlaceholder) {
    blockers.push(`reviews.json -> "${r.id}" has isPlaceholder: true`);
  }
  if (r.consentConfirmed === false) {
    blockers.push(`reviews.json -> "${r.id}" (${r.name}) has consentConfirmed: false`);
  }
}

console.log(
  `\n[check:content] Validated 14 JSON files (${clients.length} clients, ${pillars.length} pillars, ${audience.length} audience rows, ${skills.length} skill groups, ${sampleTasks.length} tasks, ${games.length} games, ${formats.length} formats, ${reviews.length} reviews, ${faqs.length} FAQs, ${Object.keys(sections).length} section groups, ${Object.keys(contactForm).length} contact fields, ${Object.keys(privacy).length} privacy fields).`
);

if (blockers.length > 0) {
  if (allowPlaceholders) {
    console.warn(`[check:content] ALLOW_PLACEHOLDERS=true — permitting preview build despite ${blockers.length} unconfirmed/placeholder item(s).`);
    process.exit(0);
  }
  console.error(`\n[check:content] LAUNCH GUARD BLOCKED PRODUCTION BUILD (${blockers.length} blocker(s)):`);
  for (const b of blockers.slice(0, 12)) console.error(`  - ${b}`);
  if (blockers.length > 12) console.error(`  ...and ${blockers.length - 12} more in reviews.json`);
  console.error('\nRun "npm run build:preview" (sets ALLOW_PLACEHOLDERS=true) for preview builds.');
  process.exit(1);
}

console.log('[check:content] Launch guard PASSED.');
