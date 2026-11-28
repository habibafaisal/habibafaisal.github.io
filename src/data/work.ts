// Work history and projects. Used by the home page (summary) and /work (full entries).
// Edit the wording freely; `summary` is the one line shown on the home page.

export interface Link {
  label: string;
  href: string;
}

export interface WorkEntry {
  id: string;
  org: string;
  role: string;
  years: string;
  context: string;
  summary: string;
  body: string[];
  links?: Link[];
}

export const work: WorkEntry[] = [
  {
    id: 'fintech',
    org: 'vfe',
    role: 'software engineer',
    years: '2026',
    context: 'advancing cash to trucking companies against their unpaid invoices. i joined after working with the same founder at sail wellness.',
    summary: 'built the core platform for an invoice-factoring fintech: funding decisions, ledger, money movement.',
    body: [
      'i designed and built the core platform from scratch: onboarding, invoice extraction, underwriting, funding, collections and the operator console.',
      'funding decisions run through a deterministic rule engine over facts an llm extracts from documents. the ai reads; the code decides. every decision replays to the same answer because the extracted facts are frozen once, and the audit trail is append-only.',
      'money moves through column (ach and fedwire). payment execution is idempotent, keyed per instruction, so retries and crash recovery don’t double-pay. the ledger is double-entry and reconciles against the bank, so differences surface on their own.',
      'i integrated plaid for bank-account ownership, fmcsa for carrier verification, auth0 for operator identity, and anthropic’s api for document parsing.',
      'i led technical development of a deterministic backtest engine for the credit rules. the useful catches there came from factoring knowledge, not from the code. one headline backtest number turned out not to be point-in-time, so we retracted it and reported a smaller, point-in-time result.',
      'i also built the frontend: the operator console and the carrier portal. i used the product the way an operator would, mapped the full operator flows, and designed the ui around them.',
      'i worked directly with the founder to turn credit policy and cash-flow rules into shipped features, and pushed for quicker feedback loops throughout.',
    ],
    links: [{ label: 'vfe.capital', href: 'https://vfe.capital' }],
  },
  {
    id: 'sail',
    org: 'sail wellness',
    role: 'technical co-founder',
    years: '2025–2026',
    context: 'health-tech. joined as an engineer in 2025 and became technical co-founder later that year.',
    summary: 'led the pivot from calorie tracking to ingredient safety, shown where people shop.',
    body: [
      'i led the pivot with the founder from calorie tracking to ingredient safety for products.',
      'instead of asking people to open our own app, we put the information at the point of purchase: a chrome extension that analyses ingredients on product, listing and checkout pages on amazon, instacart and walmart.',
      'i designed the ingredient-matching, scoring and safety-detection logic behind it.',
      'during the pivot i dropped llms from scoring, because results had to be deterministic and explainable, and pushed for no-login access so we could see real engagement.',
      'before the pivot, i built ai meal logging from photos and natural language in the mobile app, added subscriptions, and shipped the app store and play store releases.',
      'when sail hired part-time engineers, i shaped the work for them. i cut their scope and gave them the product context they needed to make good calls on their own.',
    ],
    links: [
      { label: 'sailwellness.app', href: 'https://sailwellness.app' },
      { label: 'chrome web store', href: 'https://chromewebstore.google.com/detail/sail-%E2%80%93-clean-ingredient-f/mmgnbeoipmliebeopcegepfeddbgfdag' },
    ],
  },
  {
    id: 'livedin',
    org: 'livedin',
    role: 'software engineer',
    years: '2024–2025',
    context: 'property management, saudi arabia.',
    summary: 'shipped two property-management apps to the stores, the first one in four months.',
    body: [
      'i shipped the livedin host mvp in four months: a property-management app for hosts with check-in and check-out, chat support, a booking calendar and vendor payments, synced with airbnb and other otas through a channel manager.',
      'i then built the livedin captain app for on-the-ground operations staff: task viewing, status updates and filtering.',
      'i ran both ios and android launches, from testflight and beta programs to the store releases, and introduced feature flags for controlled rollouts.',
      'i came in without knowing property management or the saudi market, and learned both on the job.',
    ],
    links: [
      { label: 'livedin.co', href: 'https://livedin.co' },
      { label: 'host on app store', href: 'https://apps.apple.com/us/app/livedin-host/id6503932993' },
      { label: 'host on google play', href: 'https://play.google.com/store/apps/details?id=com.livedin' },
      { label: 'captain on app store', href: 'https://apps.apple.com/us/app/captain-app/id6621250334' },
      { label: 'captain on google play', href: 'https://play.google.com/store/apps/details?id=com.captainapp' },
    ],
  },
];

export interface Project {
  name: string;
  href?: string;
  body: string;
}

export const projects: Project[] = [
  {
    name: 'falcon',
    href: '/falcon/',
    body: 'an open-source claude code harness for codebases where a silent bug is expensive. work is tiered by what a bug would corrupt, tests count only once seen failing, a fresh agent reviews, and every miss a human catches becomes an enforced check.',
  },
  {
    name: 'mellow',
    href: '/mellow/',
    body: 'a chrome extension that gives google docs a real dark mode: the page itself goes dark while images keep their true colours. plus a writer sidebar with chapters, notes and a daily word goal. free, with an optional pro tier.',
  },
  {
    name: 'swing badminton',
    href: 'https://swing-badminton.letsplayyy.workers.dev',
    body: 'a badminton game in the browser, controlled by tracking your hand through the webcam. play solo against the computer, or two players on one webcam. free to play.',
  },
];
