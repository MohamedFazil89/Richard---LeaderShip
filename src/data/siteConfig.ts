export const siteConfig = {
  // [CONFIRM] Public surname: Richard K Franklin vs Richard K Yusuf
  name: 'Richard K Franklin',
  shortName: 'Richard Franklin',
  role: 'Outbound corporate trainer and game-oriented learning specialist',

  // [CONFIRM] Domain, business address, reply time
  domain: 'https://richardkfranklin.example',
  businessLocation: 'Chennai, Tamil Nadu, India',
  serviceArea: 'Chennai and across India',
  replyTime: 'within one working day',

  // [CONFIRM] Phone, WhatsApp availability, email (keep Gmail or switch to domain email)
  phoneDisplay: '+91 84284 33995',
  phoneHref: 'tel:+918428433995',
  whatsappHref: 'https://wa.me/918428433995',
  whatsappConfirmed: true,
  email: 'richsamyaero12@gmail.com',

  // [CONFIRM] Affiliation with Samy Jose Boxing & Fitness Academy (false = not shown)
  showAcademyAffiliation: false,
  academyAffiliationName: 'Samy Jose Boxing & Fitness Academy',

  // [CONFIRM] Sequence of career story
  aboutOneLiner: 'Trained as an aeronautical engineer, then in business. Now he gets teams on their feet.',

  // [CONFIRM] First-person signed note on /about
  signedNote: {
    confirmed: false,
    text: 'Every session starts with a clear work problem and a task where the team has to rely on one another. The game brings behaviour into the open; the debrief turns it into something people can use back at their desk on Monday morning.',
    signature: 'Richard K Franklin',
  },

  // [CONFIRM] Verified credentials (do not publish unverified NASM title)
  credentials: [
    {
      label: 'Over 10 years of leadership experience and delivering training programmes',
      confirmed: true,
      note: '[CONFIRM] Clarify split between corporate leadership and training delivery',
    },
    {
      label: 'Aeronautical Engineering graduate; MBA',
      confirmed: true,
      note: '[CONFIRM] Add institutions if desired',
    },
    {
      label: 'Professional Trainer in Experiential Learning, IIPE Canada',
      confirmed: true,
      note: '[CONFIRM] Certificate number and year',
    },
    {
      label: 'GOAL Facilitator',
      confirmed: true,
      note: 'Game-Oriented Active Learning facilitator (not a proprietary method)',
    },
    {
      label: 'NASM fitness certification',
      confirmed: false,
      note: '[CONFIRM] Exact certificate title before naming a specific credential',
    },
  ],

  // [CONFIRM] What follow-up Richard offers after a session
  engagementSteps: [
    {
      step: '01',
      title: 'A short call about the team',
      detail: 'Identify what is getting stuck at work, group size, location and any access needs.',
    },
    {
      step: '02',
      title: 'Programme design',
      detail: 'Select or adapt tasks, constraints and debrief questions to match your goals.',
    },
    {
      step: '03',
      title: 'The session with debrief',
      detail: 'Facilitated tasks indoors or outdoors, followed by honest reflection on what happened.',
    },
    {
      step: '04',
      title: 'Follow-up',
      detail: 'Action commitments agreed at the close of the session, with a post-session check-in agreed upfront.',
    },
  ],

  // Low-commitment profile PDF
  profilePdfHref: '/richard-k-franklin-profile.pdf',
  profilePdfLabel: "Get Richard's profile (PDF)",

  // Prototype slots flag (only enabled in explicit prototype builds, never in production)
  showPrototypeSlots: import.meta.env.PUBLIC_SHOW_PROTOTYPE_SLOTS === 'true',
} as const;

export const navigationLinks = [
  { label: 'Leaders', href: '/leadership' },
  { label: 'Teams', href: '/teams' },
  { label: 'Customer teams', href: '/customer-teams' },
  { label: 'About', href: '/about' },
] as const;
