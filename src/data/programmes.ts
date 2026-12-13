import teamsHoledSheetImg from '../assets/images/teams-holed-sheet.png';
import methodBalloonsImg from '../assets/images/method-balloons.png';
import smallLoopWalkImg from '../assets/images/small-loop-walk.png';
import smallGroupTaskImg from '../assets/images/small-group-task.png';
import smallLineImg from '../assets/images/small-line.png';
import leadershipSeminarImg from '../assets/images/leadership-seminar.jpg';
import secondaryTalkCroppedImg from '../assets/images/secondary-talk-cropped.jpg';

export interface DecodedTask {
  id: string;
  title: string;
  shortLabel: string;
  task: string;
  showsUp: string;
  backAtWork: string;
  image: ImageMetadata;
  imageAlt: string;
  routeSlug: 'leadership' | 'teams' | 'customer-teams';
}

// [CONFIRM] All decoded task rows and task-to-workplace debrief links with Richard
export const decodedTasks: DecodedTask[] = [
  {
    id: 'holed-sheet',
    title: 'Holed sheet: guide balls together',
    shortLabel: 'Holed sheet',
    task: 'A group holds the edges of a large sheet with cut-out holes and tries to move balls to a target together.',
    showsUp: 'Everyone pulls their own way; one voice must coordinate before the ball drops.',
    backAtWork: 'Who sets direction when things move fast, and how others signal trouble early.',
    image: teamsHoledSheetImg,
    imageAlt: 'A corporate group outdoors holding the edges of a yellow holed sheet while guiding balls across it.',
    routeSlug: 'teams',
  },
  {
    id: 'balloon-structure',
    title: 'Balloon structure',
    shortLabel: 'Balloon structure',
    task: 'Teams build a freestanding structure from balloons and tape against a fixed clock.',
    showsUp: 'Building starts before the plan is agreed; people duplicate effort or work silently.',
    backAtWork: 'Agreeing roles, checking constraints and aligning on a plan before starting a project.',
    image: methodBalloonsImg,
    imageAlt: 'Participants kneeling and sitting in a circle indoors assembling a shared structure with blue balloons.',
    routeSlug: 'leadership',
  },
  {
    id: 'loop-walk',
    title: 'Loop walk: move as one',
    shortLabel: 'Loop walk',
    task: 'A team steps together inside a continuous loop of fabric over a set course.',
    showsUp: 'Front and back move at different speeds; instructions fail when cadence breaks.',
    backAtWork: 'Keeping hand-offs in step across shifts, departments or project stages.',
    image: smallLoopWalkImg,
    imageAlt: 'Five participants walking together outdoors inside a red fabric loop while a facilitator observes.',
    routeSlug: 'teams',
  },
];

export interface RouteProgramme {
  slug: 'leadership' | 'teams' | 'customer-teams';
  href: string;
  navLabel: string;
  title: string;
  routeLabel: string;
  seoTitle: string;
  seoDescription: string;
  problemStatement: string;
  whoItIsFor: string[];
  skills: string[];
  ctaLabel: string;
  enquiryValue: string;
  image: ImageMetadata;
  imageAlt: string;
  secondaryImages?: { image: ImageMetadata; alt: string; caption: string }[];
  sampleTasks: {
    name: string;
    whatHappens: string;
    whatChanges: string;
  }[];
  faqs: { question: string; answer: string }[];
}

export const routeProgrammes: RouteProgramme[] = [
  {
    slug: 'leadership',
    href: '/leadership',
    navLabel: 'Leaders',
    title: 'Develop leaders',
    routeLabel: 'Leadership development',
    seoTitle: 'Leadership Training for Managers | Richard K Franklin',
    seoDescription:
      'Practical leadership training for new and first-line managers. Practise briefing, deciding and following up through facilitated tasks and debriefs.',
    problemStatement:
      'For managers who now answer for other people’s work. Practise briefing, deciding and following up under a time limit.',
    whoItIsFor: [
      'New and first-line managers promoted from individual contributor roles',
      'Team leads coordinating work across peers without formal authority',
      'Department heads navigating role changes or rapid team growth',
    ],
    skills: [
      'Leadership skills',
      'Change management',
      'Coaching and mentoring',
      'Time management',
    ],
    ctaLabel: 'Plan a leadership programme',
    enquiryValue: 'Develop leaders',
    image: leadershipSeminarImg,
    imageAlt: 'Participants seated at seminar tables taking notes and listening during a facilitated leadership session.',
    secondaryImages: [
      {
        image: smallGroupTaskImg,
        alt: 'A small group seated outdoors building a paper tower together.',
        caption: 'Planning under time and material constraints before executing.',
      },
    ],
    sampleTasks: [
      {
        name: 'Balloon structure under changing rules',
        whatHappens: 'Managers are given a fixed target and mid-task changes while coordinating a team.',
        whatChanges: 'Clearer delegation, checking what was understood and adjusting without stalling.',
      },
      {
        name: 'Seated resource build',
        whatHappens: 'Limited materials and restricted communication expose assumptions made in briefings.',
        whatChanges: 'Shorter, sharper instructions and explicit confirmation before work begins.',
      },
      {
        name: 'Facilitated action debrief',
        whatHappens: 'Managers review where they stepped in too early or stayed silent too long.',
        whatChanges: 'Concrete follow-up habits for weekly team check-ins.',
      },
    ],
    faqs: [
      {
        question: 'Is this just games?',
        answer: 'No. Every task is chosen for a specific leadership behaviour—how instructions are given, how decisions are made with incomplete information, and how follow-up happens. The debrief connects those moments directly to daily management.',
      },
      {
        question: 'Do participants need to be fit?',
        answer: 'No. Roles and physical involvement are adapted to the group. Tell us about any access needs during the planning call.',
      },
      {
        question: 'Can the programme match our current leadership challenges?',
        answer: 'Yes. Programmes are customised around the behaviours your managers need to practise—such as delegation, handling difficult conversations or cross-team alignment.',
      },
    ],
  },
  {
    slug: 'teams',
    href: '/teams',
    navLabel: 'Teams',
    title: 'Build teams',
    routeLabel: 'Outbound training & team building',
    seoTitle: 'Outbound Training & Team Building | Richard K Franklin',
    seoDescription:
      'Outbound corporate training and team building in Chennai and across India. Structured tasks and debriefs that fix silos, hand-offs and communication.',
    problemStatement:
      'For groups that work side by side but not together. Shared tasks show where information and help get stuck.',
    whoItIsFor: [
      'Functional teams working in silos despite shared deadlines',
      'Cross-functional project groups with recurring hand-off friction',
      'Growing departments integrating new hires into an established team',
    ],
    skills: [
      'Outbound training',
      'Team building and motivation',
      'Interpersonal skills',
      'Problem solving',
    ],
    ctaLabel: 'Plan your team day',
    enquiryValue: 'Build teams',
    image: teamsHoledSheetImg,
    imageAlt: 'A group outdoors coordinating around a yellow sheet with cut-out holes to guide balls to a target.',
    secondaryImages: [
      {
        image: smallLoopWalkImg,
        alt: 'Participants stepping together inside a red loop on grass.',
        caption: 'Synchronising pace and communication across the whole group.',
      },
      {
        image: smallLineImg,
        alt: 'Team members standing in an outdoor line formation arms-length apart during a coordination task.',
        caption: 'Checking alignment and signal-passing under pressure.',
      },
    ],
    sampleTasks: [
      {
        name: 'Holed sheet: guide balls together',
        whatHappens: 'Every person holds part of the tension; uncoordinated movement drops the ball.',
        whatChanges: 'People notice who speaks up, who goes quiet, and how trouble gets flagged early.',
      },
      {
        name: 'Loop walk: move as one',
        whatHappens: 'Moving forward requires everyone to match pace rather than rushing ahead.',
        whatChanges: 'Better awareness of hand-offs between faster and slower stages of work.',
      },
      {
        name: 'Group problem-solving relay',
        whatHappens: 'Information sits with one subgroup while execution sits with another.',
        whatChanges: 'Sharing resources across sub-teams instead of guarding local targets.',
      },
    ],
    faqs: [
      {
        question: 'Indoors or outdoors?',
        answer: 'Both. Outbound sessions run outdoors at your offsite or a local venue; indoor sessions run in conference rooms and halls when weather, travel or schedule requires it.',
      },
      {
        question: 'Do people need to be athletic or fit?',
        answer: 'No. Fitness is used as an adaptable method, never a bootcamp. Tasks have roles for every comfort and mobility level.',
      },
      {
        question: 'What does it cost?',
        answer: 'Cost depends on group size, session length and venue. We quote clearly after a short call about your team.',
      },
    ],
  },
  {
    slug: 'customer-teams',
    href: '/customer-teams',
    navLabel: 'Customer teams',
    title: 'Customer-facing teams',
    routeLabel: 'Sales, communication & presentation',
    seoTitle: 'Sales & Customer Communication Training | Richard K Franklin',
    seoDescription:
      'Practice-led training for sales and service teams. Improve listening, questioning, cold calling, CRM discipline and presentation skills.',
    problemStatement:
      'For sales and service people. Practise listening, asking and presenting before the next real conversation.',
    whoItIsFor: [
      'Field and inside sales representatives building pipeline and handling objections',
      'Account and customer service teams managing recurring client conversations',
      'Technical specialists who need to present clearly to buyers',
    ],
    skills: [
      'Sales and communication',
      'CRM',
      'Cold calling and prospecting',
      'Presentation',
    ],
    ctaLabel: 'Talk about your sales team',
    enquiryValue: 'Customer teams',
    image: secondaryTalkCroppedImg,
    imageAlt: 'Richard facilitating an indoor session with a microphone in front of seated participants.',
    sampleTasks: [
      {
        name: 'Structured listening under constraint',
        whatHappens: 'Pairs work through a brief where assumptions cost time and rework.',
        whatChanges: 'Asking clearer discovery questions and confirming what the customer actually meant.',
      },
      {
        name: 'Live pitch and objection rounds',
        whatHappens: 'Short, timed presentations with immediate peer and facilitator feedback.',
        whatChanges: 'Tighter structure, steadier delivery and calmer responses under pushback.',
      },
      {
        name: 'Prospecting and follow-through drill',
        whatHappens: 'Participants practise opening calls and logging next steps cleanly.',
        whatChanges: 'Consistent follow-up habits and cleaner hand-offs into CRM workflows.',
      },
    ],
    faqs: [
      {
        question: 'How is this different from a lecture on sales scripts?',
        answer: 'People do not change conversations by watching slides. Participants practise the call, presentation or hand-off in the room, see where the message broke down, and run it again.',
      },
      {
        question: 'Can you tailor it to our sales cycle?',
        answer: 'Yes. Before the session we review the customer conversations, objections and follow-up bottlenecks your team actually faces.',
      },
      {
        question: 'Can this combine with team building?',
        answer: 'Yes. Many organisations pair customer communication practice with collaborative tasks so sales and delivery teams align on hand-offs.',
      },
    ],
  },
];

export interface DeliveryFormat {
  id: string;
  name: string;
  fits: string;
  summary: string;
  confirmed: boolean;
}

// [CONFIRM] Residential offsite and Spaced series must stay false until confirmed by Richard
export const deliveryFormats: DeliveryFormat[] = [
  {
    id: 'half-day',
    name: 'Half day, indoor',
    fits: 'One issue, one team',
    summary: 'Focused 3–4 hour session at your office or conference room, built around one clear behaviour and debrief.',
    confirmed: true,
  },
  {
    id: 'full-day',
    name: 'Full-day outbound',
    fits: 'Teamwork, communication, problem solving',
    summary: 'Full day of outdoor or mixed experiential tasks, structured reflection and practical workplace commitments.',
    confirmed: true,
  },
  {
    id: 'residential',
    name: 'Residential offsite',
    fits: 'Leadership group, reset after change',
    summary: 'Multi-day immersive programme at an offsite venue.',
    confirmed: false,
  },
  {
    id: 'spaced-series',
    name: 'Spaced series',
    fits: 'Manager development with follow-up',
    summary: 'Staggered sessions over several weeks with workplace practice between sessions.',
    confirmed: false,
  },
];

export const commonFaqs = [
  {
    question: 'Is this just games?',
    answer: 'No. Each task is designed around a specific workplace behaviour and followed by a structured debrief so participants connect what happened in the task to how they work together.',
  },
  {
    question: 'Do people need to be fit?',
    answer: 'No. Fitness is used as an adaptable method, never a test or bootcamp. Tell us about any access needs beforehand and roles can be adapted.',
  },
  {
    question: 'Can you work to our goal?',
    answer: 'Yes. Programmes are customised with each client around the team’s context, challenges and schedule.',
  },
  {
    question: 'Indoors or outdoors?',
    answer: 'Both. Sessions run outdoors for outbound training or indoors in meeting and conference spaces.',
  },
  {
    question: 'What does it cost?',
    answer: 'Cost depends on group size, session length and venue. We share a clear quote after a short call.',
  },
] as const;
