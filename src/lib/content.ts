import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

const contentDir = join(process.cwd(), 'src', 'content');

function parseJsonWithSchema<T>(filename: string, schema: z.ZodType<T>): T {
  const fullPath = join(contentDir, filename);
  let raw: string;
  try {
    raw = readFileSync(fullPath, 'utf8');
  } catch (err) {
    throw new Error(`Missing content file "src/content/${filename}": ${(err as Error).message}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Invalid JSON syntax in "src/content/${filename}": ${(err as Error).message}`);
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - field "${issue.path.join('.') || '(root)'}": ${issue.message}`)
      .join('\n');
    throw new Error(`Validation failed in "src/content/${filename}":\n${details}`);
  }

  return result.data;
}

export const SiteSchema = z.object({
  name: z.string().min(1),
  nav: z.array(z.tuple([z.string().min(1), z.string().min(1)])).min(1),
  hero: z.object({
    headline: z.string().min(1),
    accent: z.string().min(1),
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
    highlights: z.array(z.tuple([z.string().min(1), z.string().min(1)])).length(3),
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
});

export const AboutSchema = z.object({
  text: z.string().min(1),
  stats: z
    .array(
      z.object({
        value: z.number(),
        suffix: z.string(),
        label: z.string().min(1),
      })
    )
    .min(1),
  credentials: z
    .array(
      z.object({
        title: z.string().min(1),
        confirm: z.boolean(),
      })
    )
    .min(1),
});

export const PillarsSchema = z
  .array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      line: z.string().min(1),
      atWork: z.string().min(1),
      image: z.string().min(1),
      imageWidth: z.number().int().positive(),
      imageHeight: z.number().int().positive(),
    })
  )
  .min(1);

export const AudienceSchema = z
  .array(
    z.object({
      who: z.string().min(1),
      pain: z.string().min(1),
      give: z.string().min(1),
    })
  )
  .min(1);

export const ClientsSchema = z
  .array(
    z.object({
      name: z.string().min(1),
      logo: z.string().min(1),
      logoWidth: z.number().int().positive(),
      logoHeight: z.number().int().positive(),
      show: z.boolean(),
    })
  )
  .min(1);

export const SkillsSchema = z
  .array(
    z.object({
      group: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    })
  )
  .min(1);

export const SampleTasksSchema = z
  .array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      pillar: z.enum(['leadership', 'team', 'wellness']),
      summary: z.string().min(1),
      builds: z.string().min(1),
      image: z.string().min(1),
      imageWidth: z.number().int().positive(),
      imageHeight: z.number().int().positive(),
      confirm: z.boolean(),
    })
  )
  .min(1);

const GameUiSchema = z.object({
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
          walkthroughSteps: z
            .array(
              z.object({
                icon: z.enum(['move', 'tilt', 'call']),
                title: z.string().min(1),
                body: z.string().min(1),
              })
            )
            .length(3),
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

export const GamesSchema = z
  .array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      mechanic: z.enum(['balance', 'sequence', 'rhythm', 'hold']),
      hook: z.string().min(1),
      controls: z.string().min(1),
      durationSec: z.number().int().positive(),
      debrief: z.object({
        happened: z.string().min(1),
        ask: z.string().min(1),
        atWork: z.string().min(1),
      }),
      ui: GameUiSchema.optional(),
      uiOverrides: GameUiSchema.partial().optional(),
      confirm: z.boolean(),
    })
  )
  .min(1);

export const FormatsSchema = z
  .array(
    z.object({
      title: z.string().min(1),
      length: z.string().min(1),
      bestFor: z.string().min(1),
      steps: z.array(z.string().min(1)).min(1),
      confirm: z.boolean(),
    })
  )
  .min(1);

export const ReviewsSchema = z
  .array(
    z.object({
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
    })
  )
  .min(1);

export const FaqsSchema = z
  .array(
    z.object({
      q: z.string().min(1),
      a: z.string().min(1),
      confirm: z.boolean(),
    })
  )
  .min(1);

export const SectionsSchema = z.object({
  programs: z.object({ heading: z.string().min(1), intro: z.string().min(1), atWorkLabel: z.string().min(1) }),
  audience: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    problemLabel: z.string().min(1),
    whatILabel: z.string().min(1),
    contactLabel: z.string().min(1),
  }),
  tasks: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    filterLabel: z.string().min(1),
    allLabel: z.string().min(1),
    leadershipLabel: z.string().min(1),
    teamLabel: z.string().min(1),
    wellnessLabel: z.string().min(1),
    buildsLabel: z.string().min(1),
  }),
  skills: z.object({ heading: z.string().min(1), intro: z.string().min(1) }),
  formats: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    stepsLabel: z.string().min(1),
    bestForLabel: z.string().min(1),
  }),
  about: z.object({
    heading: z.string().min(1),
    credentialsLabel: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
  reviews: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    accessibleLabel: z.string().min(1),
    badgeLabel: z.string().min(1),
    ratingLabel: z.string().min(1),
  }),
  faq: z.object({ heading: z.string().min(1), intro: z.string().min(1) }),
  contact: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    callLabel: z.string().min(1),
    whatsappLabel: z.string().min(1),
    emailLabel: z.string().min(1),
    privacyNote: z.string().min(1),
    privacyLinkLabel: z.string().min(1),
  }),
  ui: z.object({
    planSessionLabel: z.string().min(1),
    menuLabel: z.string().min(1),
    closeLabel: z.string().min(1),
    closeMenuLabel: z.string().min(1),
    themeSwitchLabel: z.string().min(1),
    themeSwitchPrefix: z.string().min(1),
    lightThemeLabel: z.string().min(1),
    darkThemeLabel: z.string().min(1),
    primaryNavLabel: z.string().min(1),
    mobileNavLabel: z.string().min(1),
    footerNavLabel: z.string().min(1),
    footerContactLabel: z.string().min(1),
    privacyLabel: z.string().min(1),
    privacyNoticeLabel: z.string().min(1),
    skipLinkLabel: z.string().min(1),
    previewLabel: z.string().min(1),
    previewDescription: z.string().min(1),
  }),
});

export const ContactFormSchema = z.object({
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
  fieldErrors: z.object({
    name: z.string().min(1),
    organisation: z.string().min(1),
    email: z.string().min(1),
    phone: z.string().min(1),
    interest: z.string().min(1),
  }),
  serverError: z.string().min(1),
});

export const PrivacySchema = z.object({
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
});

export type SiteContent = z.infer<typeof SiteSchema>;
export type AboutContent = z.infer<typeof AboutSchema>;
export type PillarItem = z.infer<typeof PillarsSchema>[number];
export type AudienceItem = z.infer<typeof AudienceSchema>[number];
export type ClientItem = z.infer<typeof ClientsSchema>[number];
export type SkillGroup = z.infer<typeof SkillsSchema>[number];
export type SampleTaskItem = z.infer<typeof SampleTasksSchema>[number];
export type GameItem = z.infer<typeof GamesSchema>[number];
export type GameUiContent = z.infer<typeof GameUiSchema>;
export type FormatItem = z.infer<typeof FormatsSchema>[number];
export type ReviewItem = z.infer<typeof ReviewsSchema>[number];
export type FaqItem = z.infer<typeof FaqsSchema>[number];
export type SectionsContent = z.infer<typeof SectionsSchema>;
export type ContactFormContent = z.infer<typeof ContactFormSchema>;
export type PrivacyContent = z.infer<typeof PrivacySchema>;

export function loadAllContent() {
  return {
    site: parseJsonWithSchema('site.json', SiteSchema),
    about: parseJsonWithSchema('about.json', AboutSchema),
    pillars: parseJsonWithSchema('pillars.json', PillarsSchema),
    audience: parseJsonWithSchema('audience.json', AudienceSchema),
    clients: parseJsonWithSchema('clients.json', ClientsSchema),
    skills: parseJsonWithSchema('skills.json', SkillsSchema),
    sampleTasks: parseJsonWithSchema('sample-tasks.json', SampleTasksSchema),
    games: parseJsonWithSchema('games.json', GamesSchema),
    formats: parseJsonWithSchema('formats.json', FormatsSchema),
    reviews: parseJsonWithSchema('reviews.json', ReviewsSchema),
    faqs: parseJsonWithSchema('faqs.json', FaqsSchema),
    sections: parseJsonWithSchema('sections.json', SectionsSchema),
    contactForm: parseJsonWithSchema('contact-form.json', ContactFormSchema),
    privacy: parseJsonWithSchema('privacy.json', PrivacySchema),
  };
}
