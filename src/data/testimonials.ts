export interface ParticipantQuote {
  id: string;
  quote: string;
  author: string;
  context: string;
  // [CONFIRM] Confirm event, organisation, trainer and name consent before publishing
  consentConfirmed: boolean;
  featuredOnHome: boolean;
  note?: string;
}

export const participantQuotes: ParticipantQuote[] = [
  {
    id: 'vinoli',
    quote: 'Thanks for the session. it was very useful and fun filled activities. Keep doing this.',
    author: 'Vinoli.V',
    context: 'Session participant',
    consentConfirmed: true,
    featuredOnHome: true,
    note: '[CONFIRM] Confirm event, organisation, trainer and name consent',
  },
  {
    id: 'madhu',
    quote: 'For me, it was a very engaging, fun, and informative learning session. It was really interesting.',
    author: 'Madhu naidu',
    context: 'Session participant',
    consentConfirmed: true,
    featuredOnHome: true,
    note: '[CONFIRM] Confirm event, organisation, trainer and name consent',
  },
  {
    id: 'lakshya',
    quote: 'The session was great. I enjoyed it thoroughly. It was very thoughtful and engaging.',
    author: 'Lakshya D',
    context: 'Session participant',
    consentConfirmed: true,
    featuredOnHome: false,
    note: '[CONFIRM] Confirm event, organisation, trainer and name consent',
  },
  {
    id: 'fazil',
    quote: 'Excellent learning...the way of conveying the philosophical ideology and how we should not judge a person by a first glance…',
    author: 'Mohamed Fazil n',
    context: 'Session participant (excerpt)',
    consentConfirmed: false,
    featuredOnHome: false,
    note: '[CONFIRM] Drop if connected to Richard’s team; confirm consent and event',
  },
];

// Prototype-only layout slots for buyer testimonials.
// NEVER rendered in production; production build fails if either string appears in dist/client.
export const prototypeBuyerSlots = [
  {
    quote:
      '[FICTIONAL PLACEHOLDER – REPLACE BEFORE PUBLICATION] Our managers started agreeing on owners before leaving meetings.',
    author: 'HR / L&D Buyer Slot (To Collect)',
  },
  {
    quote:
      '[FICTIONAL PLACEHOLDER – REPLACE BEFORE PUBLICATION] The debrief made it easy to talk about how we hand work over.',
    author: 'Department Head Buyer Slot (To Collect)',
  },
];
