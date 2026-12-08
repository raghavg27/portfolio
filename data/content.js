// -----------------------------------------------------------------------------
// Edit everything about the site from this one file.
// Text, ventures, roles, skills and contacts all live here.
// In role bullets, wrap emphasis in **double asterisks** to render it bold.
// -----------------------------------------------------------------------------

export const site = {
  name: { first: "Raghav", last: "Gupta" },
  tagline: "Websites · Software · AI systems",
  issue: "Vol. 01 · No. 03",
  github: "https://github.com/raghavg27",
  email: "raghavg2705@gmail.com",
  linkedin: "https://linkedin.com/in/raghavg27/",
  phone: "+91 98184 76527",
  phoneHref: "+919818476527",
  url: "https://raghavbuilds.online",
  location: "Delhi–NCR, India",
  year: 2026,
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#building" },
  { label: "Systems", href: "#systems" },
  { label: "Method", href: "#method" },
  { label: "Record", href: "#record" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// Google Calendar booking page. Every call to action points here, because many
// visitors have no mail client set up and a mailto link would do nothing.
const bookingUrl = "https://calendar.app.google/iN3waBnLenQsj1cq8";

// Call-to-action buttons. `cv` renders a button that opens the CV modal;
// `external` opens in a new tab. Used by Hero, Masthead, MobileNav and Colophon.
export const cta = {
  // Primary button in the hero and the mobile menu.
  book: { label: "Book a 20-min call", href: bookingUrl, external: true, arw: "↗" },
  start: { label: "Start a project", href: bookingUrl, external: true, arw: "↗" },
  whatsapp: {
    label: "WhatsApp",
    href: `https://wa.me/${site.phoneHref.replace("+", "")}`,
    external: true,
    arw: "↗",
  },
  services: { label: "See services", href: "#services", arw: "↓" },
  getResume: { label: "Get resume", cv: true, arw: "→" },
  resume: { label: "Get my resume", cv: true, arw: "→" },
  resumeShort: { label: "Resume", cv: true, arw: "→" },
  linkedin: {
    label: "Message on LinkedIn",
    href: "https://linkedin.com/in/raghavg27/",
    external: true,
    arw: "↗",
  },
  work: { label: "Read the case studies", href: "/work", arw: "→" },
  heroNote: "Taking new projects — remote, worldwide. Replies within a day.",
  footerNote: "Remote, worldwide · Independent contractor, invoiced from India.",
};

export const ticker = [
  { strong: "Taking new projects", rest: " — Remote, worldwide", dot: true },
  { rest: "Websites · Full-stack apps · RAG · AI automation" },
  { rest: "AEO · Security audits · AI evaluation" },
  { rest: "Delhi–NCR · India" },
];

export const hero = {
  eyebrowLeft: "Full-stack & AI engineer",
  eyebrowRight: "Remote · Worldwide",
  lede:
    "Speed from the tools. Judgment from experience. I build products that hold up in production. Now that AI takes care of the code, I care about the system around it: how it is designed, who can see the data, how it holds up against attack, and whether users can trust it.",
  figures: [
    { n: "5 yrs", lines: ["Building, shipping products"] },
    { n: "7 Products", lines: ["Shipped", "from spec to working software"] },
    { n: "1 Goal", lines: ["Ship trust: secure, private, and honest products"] },
  ],
  // The link rows under the figures. `external` opens in a new tab.
  rows: [
    {
      title: "Live",
      links: [
        { label: "Shway App", href: "/work/shway" },
        { label: "Wishcode", href: "https://wishcode-ai.vercel.app", external: true },
        { label: "GitIssue", href: "https://report-git-issue.vercel.app", external: true },
        { label: "Steno", href: "/work/steno" },
        { label: "Equity Crew", href: "/work/equity-crew" },
        { label: "Git Guide", href: "/work/git-guide" },
      ],
    },
    {
      title: "Now building",
      links: [{ label: "Squared Up", href: "/work/squared-up" }],
    },
  ],
};

// -----------------------------------------------------------------------------
// The "Now" band — sits directly under the hero so the AI-evaluation work, which
// is the whole SDET → AI-eval pivot, is the first concrete thing on the page.
// It links to the `evaluation` case study below, which is its artifact.
// -----------------------------------------------------------------------------
export const now = {
  folio: "§ Current assignment",
  meta: "Handshake AI · Contract · Since March 2026 · Remote",
  lede:
    "Correctness used to be binary: run it twice, get the same answer. AI coding agents broke that assumption, and I moved toward the break rather than away from it. I design the evaluation environments that decide whether an agent actually did the job — and the hard part is not the agent, it is making a red run mean exactly one thing.",
  anatomy: [
    { k: "Specification", v: "The task in prose, the way a ticket would arrive." },
    { k: "Environment", v: "Dockerised, pinned, no network at solve time." },
    { k: "Reference", v: "A known-good solution — the control on the verifier." },
    { k: "Verifier", v: "Objective pass/fail on outcomes, never on the transcript." },
  ],
  link: { label: "How I test an agent", href: "/work/ai-agent-evaluation", arw: "→" },
};

// -----------------------------------------------------------------------------
// Services — the first section under the hero. Every card's `proof` points at
// work that already exists on this site; a service with nothing to point at
// gets `proof: null` rather than an invented example. `turnaround` is optional
// and rendered only when present — only put a number here you can stand behind.
// -----------------------------------------------------------------------------
export const services = [
  {
    slug: "websites",
    name: "Website design and development",
    line: "A fast, custom website for your business, designed and built by one person, so what you approve is what goes live.",
    deliverables: [
      "Custom design in Next.js and React",
      "Smooth animation that holds attention",
      "Set up for Google and social sharing",
    ],
    proof: { label: "Shway Website Landing Page", href: "https://www.letshway.com", external: true },
    turnaround: "1–2 weeks",
  },
  {
    slug: "apps",
    name: "Web app development",
    line: "Your complete product, from first idea to launch: the screens, the server, the database and the testing.",
    deliverables: [
      "React and Next.js front end",
      "Django or Node.js back end",
      "PostgreSQL database, ready to deploy",
    ],
    proof: { label: "Squared Up: payments app", href: "/work/squared-up" },
    turnaround: "3–5 weeks for a first release",
  },
  {
    slug: "automation",
    name: "AI automation",
    line: "I automate slow, repeated work such as research and reporting with AI agents, and check their results so you can rely on them.",
    deliverables: [
      "Custom AI agents for your process",
      "Automatic checks and retries",
      "Finished reports, ready to use",
    ],
    proof: { label: "Equity Crew: research agents", href: "/work/equity-crew" },
    turnaround: "1–2 weeks",
  },
  {
    slug: "rag",
    name: "AI chatbot for your documents (RAG)",
    line: "A chatbot that answers questions from your own documents, shows where each answer came from, and does not guess.",
    deliverables: [
      "Set up to search your content",
      "Source shown with every answer",
      "Fast replies",
    ],
    proof: { label: "Git Guide: documentation assistant", href: "/work/git-guide" },
    turnaround: "1–2 weeks",
  },
  {
    slug: "aeo",
    name: "AI search optimisation (AEO)",
    line: "Get your site ready to be found and quoted by ChatGPT, Claude, Perplexity and AI search.",
    deliverables: [
      "Structured data",
      "Access for AI crawlers",
      "Content written to be quoted",
    ],
    proof: { label: "Steno: structured data and crawler rules", href: "/work/steno" },
    turnaround: "3–5 days",
  },
  {
    slug: "security",
    name: "Application security audit",
    line: "I test your app the way an attacker would, then give you a clear list of what to fix first.",
    deliverables: [
      "Login and access control checks",
      "Tests for data leaks between users",
      "Findings ranked by risk, with fixes",
    ],
    proof: { label: "Squared Up: access rule tests", href: "/work/squared-up" },
    turnaround: "3–7 days",
  },
  {
    slug: "evaluation",
    name: "AI agent and LLM evaluation",
    line: "Find out how often your AI feature fails, and where, before your customers do.",
    deliverables: [
      "Repeatable test tasks",
      "Hard and unusual cases",
      "Clear pass or fail results",
    ],
    proof: { label: "How I test an AI agent", href: "/work/ai-agent-evaluation" },
    turnaround: "1–2 weeks for a first test set",
  },
  {
    slug: "testing",
    name: "Test automation",
    line: "Automated tests that catch broken features before every release, so you ship faster with less manual checking.",
    deliverables: [
      "Web, mobile and API testing",
      "Load testing",
      "Runs automatically on every change",
    ],
    proof: { label: "Record: 60–70% less manual testing", href: "#record" },
    turnaround: "1–2 weeks for a first set of tests",
  },
];


export const servicesSection = {
  folio: `§ Services · ${services.length}`,
  link: { ...cta.book, label: "Not sure which? Book a 20-min call" },
};

// -----------------------------------------------------------------------------
// The Method band — how the speed and the proof fit together. AI is named in
// the Build step and nowhere else on purpose: it is the tool, not the pitch.
// -----------------------------------------------------------------------------
export const method = {
  folio: "§ How I work",
  intro:
    "AI writes a lot of my first drafts — code, tests, copy. That is what lets one engineer move at the pace of a team. What it does not do is decide when the work is right. That part is five years of test engineering, and it is built into every step.",
  steps: [
    {
      no: "Step 01 · Spec",
      h: "Pin down what done means.",
      p: "Before any code: the outcome, the edge cases, and the check that will prove it. On Squared Up that was a written domain spec whose worked examples later became the test suite.",
    },
    {
      no: "Step 02 · Build",
      h: "Build with Claude in the loop.",
      p: "Claude Code is my main engineering tool, set up per project: context engineering in a project memory file that records the architecture and its contracts, custom skills, MCP servers for the browser and outside tools, and sub-agents for parallel research and review. Plan first, then build, then check the result in a real browser. It is how a solo build covers frontend, backend and infrastructure without cutting corners.",
    },
    {
      no: "Step 03 · Verify",
      h: "Prove it, don't eyeball it.",
      p: "Property-based tests on money math, schema guardrails on agent output, relevance floors on retrieval, verifiers checked against a reference solution. AI speeds up the writing; the checks make it safe to ship.",
    },
    {
      no: "Step 04 · Ship",
      h: "Ship small, then widen.",
      p: "Dockerised, deployed, observable — and honest about scope: what shipped, what is parked, and why. Then the next loop starts from real use instead of guesses.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Case studies. Each one is both a card in the Building grid and a page at
// /work/<slug>. Shape (every field except `slug`, `name`, `tag`, `status`,
// `card`, `meta`, `links` and `lede` is optional and skipped when absent):
//
//   slug     URL segment. Also the React key.
//   card     the ~70-word blurb used by the Building grid.
//   meta     [key, value] pairs, rendered into a <dl> on the card and the page.
//   links    { live, repo, appStore?, playStore? } — null, not "", when a link does not exist.
//   lede     the standfirst under the case-study headline.
//   problem  array of paragraphs.
//   approach { p: [paragraphs], diagram: string } — diagram renders in <pre>.
//   decisions[] { n, h, p } — the engineering-judgement section.
//   proof    { p, bullets[] } — how the thing is proved to work. **bold** works.
//   scope    { built[], deferred[] } — honest shipped-vs-parked.
//   shot     { src, w, h, alt, cap, portrait? } — a real screenshot, framed as a
//            plate; `portrait: true` caps the plate width for tall images.
// -----------------------------------------------------------------------------
export const caseStudies = [
  {
    slug: "shway",
    name: "Shway App",
    tag: "Social plans app for iOS and Android",
    status: "Live · App Store and Google Play",
    card: [
      "An app that turns “we should do something” into a real plan with people in it.",
      "You post a plan, and others swipe and **ask to join**.",
      "The host picks who comes, and a **group chat** opens.",
      "I built it **from zero** as founding engineer, led the small team, and took it to launch.",
      "It has **7,000+ registered users**.",
    ],
    meta: [
      ["Role", "Founding Software Engineer"],
      ["Users", "7,000+ registered"],
      ["Mobile", "React Native · TypeScript"],
      ["Backend", "Django · PostgreSQL · Redis"],
    ],
    links: {
      live: null,
      repo: null,
      appStore: "https://apps.apple.com/app/shway/id6499040068",
      playStore: "https://play.google.com/store/apps/details?id=com.shway.Shway",
    },
    lede:
      "Shway turns “we should do something this weekend” into a plan with people in it. I built it from the first commit with a small team that I headed, and took it to launch on iOS and Android.",
    problem: [
      "I started from nothing: no codebase, no schema and no release process. I headed the engineers who built the app with me, decided how the system would fit together, supervised the work and wrote a large share of it myself. At launch the last mile was mine: reliability, performance, sign-in, analytics, store releases and production fixes.",
      "Leading and building at once meant two jobs. One was to keep several people moving on one product without breaking the work of each other. The other was to be the person who answers when production does something strange.",
    ],
    approach: {
      p: [
        "People sign in with a phone number, Google or Apple, then post plans with a venue, a time and a limit on places. Others find them in a swipe feed and ask to join. The host approves, a group chat opens, and a feedback and reputation loop follows the plan. A Pro subscription and one-off purchases earn the revenue. In total this is about 50 screens, about 150 API routes and more than 35 data models.",
        "The app is a React Native client and a Django monolith, in two repositories. I chose a monolith on purpose. A small team needs one thing to deploy, one database to reason about and clear ownership inside the code. Seven Django apps give the boundaries. One ASGI process serves both HTTP and WebSockets, so real-time chat did not need a second service.",
      ],
      diagram: ` React Native app (iOS, Android)
   screens → Redux slices / context → typed API modules
      │ REST            │ WebSocket          │ signed upload
      ▼                 ▼                    ▼
 ┌─────────────── Heroku ────────────────┐   Cloudinary
 │ gunicorn + Uvicorn workers (ASGI)     │
 │  Django + DRF        Channels         │
 │  user · event · chats · home ·        │──► WhatsApp Cloud API
 │  notifications · interests · queries  │──► Firebase Cloud Messaging
 │                                       │◄── RevenueCat webhook
 │  release phase: migrations            │
 │  scheduler: reminders, refunds        │
 └──────┬──────────────────────┬─────────┘
        ▼                      ▼
    PostgreSQL            Redis (chat fan-out)`,
    },
    decisions: [
      {
        n: "01",
        h: "Only a rejected session logs you out.",
        p: "A failed profile load used to sign people out, whatever the cause. A restarting server would have pushed everyone who opened the app back to login. Now only a 401 does. Anything else keeps the session, says what happened, and retries on a backoff, on return to the app and on reconnect.",
      },
      {
        n: "02",
        h: "Stop asking so often.",
        p: "The app polled three endpoints every 15 seconds to decide which tabs needed a red dot, and those polls were about 95% of all requests. I replaced them with one endpoint, called when something has probably changed: a push arrives, a tab gains focus or the app returns. A 90-second backstop covers the rest. An idle open app now sends about 94% fewer requests, with no new WebSocket infrastructure.",
      },
      {
        n: "03",
        h: "Count queries, then prove the output did not change.",
        p: "I removed N+1 queries from the feed, the join request list, interests and the city page. On a copy of production data I compared old and new responses byte for byte, across 1,524 events for the join request list. A faster endpoint that returns something slightly different breaks apps that I cannot update.",
      },
      {
        n: "04",
        h: "Fix the photo before blaming the server.",
        p: "Uploads were slow. Measurement showed that the image service took one to three seconds and the rest was a 3 to 10 MB camera original on a mobile network. The app now resizes to 1440px and shows progress. I also moved uploads direct to Cloudinary. My numbers said that this would not make them faster. I did it to keep photo traffic off a small web server.",
      },
      {
        n: "05",
        h: "Login over WhatsApp.",
        p: "SMS codes were expensive, so I moved phone login to the WhatsApp Cloud API and took on what the hosted provider used to do: expiry, attempt limits, per-IP limits, a daily cost cap, and a failed resend that does not cancel the code already delivered. People without WhatsApp are pointed to Google or Apple.",
      },
      {
        n: "06",
        h: "One phone number, one account.",
        p: "Real people have two Google accounts and one number. Linking never overwrites a number or takes it from another account. It returns a conflict. A person matched to an existing account sees a masked email, so they know which account to prove. This came from watching someone in analytics fail the same step again and again.",
      },
    ],
    proof: {
      p: "These are measured results. Changes in the app reach a person when they update it.",
      bullets: [
        "**Join requests screen:** database queries went from 2,012 to 143, and time to list from 3.2s to about 0.55s (135 requests, simulator).",
        "**City page group list:** from 1,394ms to 63ms on a copy of production data, and the response from 61 KB to 3 KB.",
        "**Idle badge traffic:** from 12 requests a minute for each open app to under 1.",
        "**API response time:** 44ms median and 71ms at the 95th percentile (October 2026).",
        "**Tests:** about 400 backend tests, Jest suites on the app, and scripted Maestro flows on a real Android phone and an iOS simulator.",
        "**Watching production:** Sentry on the app and the API, and PostHog events across sign-up, plans, chat and purchases.",
      ],
    },
    scope: null,
    shot: null,
  },

  {
    slug: "wishcode",
    name: "Wishcode",
    tag: "A public list of app wishes",
    status: "Live · open source",
    card: [
      "A public list where people ask for the app that they wish existed.",
      "You post your wish in one sentence, with **no account**.",
      "Others add a **me-too**.",
      "A developer claims the wish and posts a live link.",
      "The people who asked **decide if it works**.",
      "It also suggests similar wishes by **meaning**, not only by matching words.",
    ],
    meta: [
      ["Stack", "Next.js · Supabase · pgvector"],
      ["Accounts", "None to make a wish"],
      ["Proof of done", "Voted by the people who asked"],
    ],
    links: { live: "https://wishcode-ai.vercel.app", repo: "https://github.com/raghavg27/wishcode" },
    lede:
      "People post the apps that they want. Developers build them. The hard part is to let a visitor with no account write to a public site, and still trust what the site shows.",
    problem: [
      "A person with an idea for an app has no good place to put it, and a developer who looks for something to build does not know what people want. A public list answers both, but only if it takes a few seconds to add to it.",
      "A sign up form would stop most visitors. Without one, the same person can post again and again, vote many times or add spam. The site also shows links from developers that nobody has checked, so it needs a fair way to say which links work.",
    ],
    approach: {
      p: [
        "A wish is one sentence of 20 to 200 characters. Each wish shows how many people want it, which developers build it and what they finish. Developers sign in with GitHub. Visitors do not sign in at all.",
        "The browser sends every write to the Next.js server. The server checks who is asking and calls a database function. The function applies the rate limits and does the write, so the rules sit in one place.",
      ],
      diagram: `Browser
   │  Server Action (same-origin POST)
   ▼
Next.js server
   │  device cookie or GitHub session
   │  Turnstile check on each new wish
   ├────────────► embed function (gte-small, 384 numbers)
   ▼
Postgres functions  (only the server can run them)
   ├─ rate limits
   ├─ similar wishes  (meaning first, then trigram)
   ├─ wishes · me-toos · claims · links · votes
   └─ triggers keep the counts and the status`,
    },
    decisions: [
      {
        n: "01",
        h: "No account to make a wish.",
        p: "The first write puts a random token in an `httpOnly` cookie. The database keeps only a SHA-256 hash of it. That is enough to allow one me-too for each device on each wish, and to know which visitor posted a wish. A visit that only reads gets no cookie.",
      },
      {
        n: "02",
        h: "The browser never talks to the database.",
        p: "Row-level security is on for the tables and there are no policies, so the public key can read and write nothing. Every write goes through functions that only the server can run, and every read goes through the server.",
      },
      {
        n: "03",
        h: "Find duplicates by meaning.",
        p: "Two people say the same wish in different words. A Supabase Edge Function turns the text into numbers with the gte-small model, and wishes with a similarity of 0.89 or more show before you post, 3 at most. You can add a me-too to one of them or post yours anyway. If the function fails, a text match takes over, because a suggestion must never block a post.",
      },
      {
        n: "04",
        h: "The people who asked decide if it works.",
        p: "A link starts as unverified. The vote of the wisher decides. If the wisher does not vote, 3 votes from people who added a me-too decide. A link that is voted down is folded behind a warning.",
      },
      {
        n: "05",
        h: "A claim does not lock a wish.",
        p: "Many developers can claim the same wish, claims do not expire and a developer can post a link without a claim. One person who claims and then stops cannot block the others.",
      },
      {
        n: "06",
        h: "The database keeps the counts.",
        p: "Triggers update the me-too, claim and link counts and the status of each wish. The numbers stay correct when many writes arrive together, whatever code made the write.",
      },
    ],
    proof: {
      p: "Anyone can write to this site, so the checks are about abuse as much as about features.",
      bullets: [
        "**Unit tests** with Vitest cover validation, votes, sign in, email and the bot check.",
        "**A SQL smoke test** runs against a scratch database and rolls back all that it did.",
        "**Rate limits** apply to each device, network and developer. A device can post 2 wishes a day and a shared network 20.",
        "**No stored IP addresses.** Rate limits use a salted hash that expires within one day.",
        "**Watching production:** Sentry for errors and PostHog for product analytics.",
      ],
    },
    scope: null,
    shot: {
      src: "/work/wishcode-landing.png",
      w: 2400,
      h: 940,
      alt: "The Wishcode landing page on a dark night sky. A large headline reads I wish there was an app that splits a dinner bill from a photo of the receipt, with a yellow Make a wish button below it.",
      cap: "The landing page. The headline is the form: finish the sentence and make a wish.",
    },
  },

  {
    slug: "squared-up",
    name: "Squared Up",
    tag: "UPI-native expense splitting",
    status: "Shipped · open source",
    card: [
      "A Splitwise alternative made for India.",
      "Split the bill, then settle in **one UPI tap**.",
      "It installs on your phone straight from the browser.",
      "Money is stored in **whole paise**, so there are no rounding errors.",
      "The money rules are **tested** before they touch a database.",
    ],
    meta: [
      ["Stack", "Django · DRF · PostgreSQL · React PWA"],
      ["Money", "Integer paise · no floats"],
      ["Proved with", "Spec vectors + Hypothesis"],
    ],
    links: { live: null, repo: "https://github.com/raghavg27/squared-up" },
    lede:
      "Splitwise got worse and it never understood UPI. Squared Up is the version I wanted. The interesting part is not the app — it is that the money math is a framework-free Python package, proved out before Django ever sees it.",
    problem: [
      "Group expenses are a rounding problem wearing a social costume. ₹1,000 split three ways is not ₹333.33 each — it is 33,334 paise and 33,333 and 33,333, and whoever gets the spare paise has to be decided by a rule that gives the same answer every time or the balances quietly drift apart. Splitwise handles this and hides it.",
      "What it does not handle is the settlement. In India the money moves over UPI, and every existing app stops at “you owe Aarav ₹412” and leaves the chase to WhatsApp. So the product bet is small — carry the split all the way to a payable intent — and the engineering bet is that the money core has to be provably right, because a payments app that is 99% right is a payments app people stop trusting.",
    ],
    approach: {
      p: [
        "`backend/domain/` is a plain Python package with no Django import anywhere in it. It takes numbers and returns numbers. Models, serialisers and views call into it and never re-derive a split themselves, so there is exactly one place in the system where money math happens — and exactly one place to test it.",
        "Everything above that is an ordinary modular monolith: phone-OTP to JWT, group membership, expenses, balances, settlements. The frontend is a separate Vite app that talks to `/api/v1` and installs as a PWA. `docker compose up --build` brings up Postgres, Django behind gunicorn, and an nginx-served frontend in one command.",
      ],
      diagram: `frontend-monzo/    React · Vite · Tailwind · installable PWA
       │
       │  fetch /api/v1   (JWT bearer, Idempotency-Key)
       ▼
backend/           Django + DRF — modular monolith
  core/            auth · directory · groups · expenses
                   balances · turn · settlements · AI entry
       │
       │  calls into, never re-implements
       ▼
backend/domain/    pure Python — zero Django imports
  money.py         integer paise, no floats anywhere
  split.py         largest-remainder allocation
  balance.py       balances derived from the ledger
  simplify.py      debt minimisation
  turn.py          "Turn to Pay" fairness rotation
  upi.py           upi://pay intent builder
       ▲
       └── tests/test_vectors.py    every worked spec example
           tests/test_property.py   Hypothesis invariants
                                    (both run with no database)`,
    },
    decisions: [
      {
        n: "01",
        h: "Money is an integer, or it is a bug.",
        p: "Every amount is paise, as an `int`, end to end: request body, domain, ORM column, response. No floats, no `Decimal`, no currency library. Rounding is not the database's problem or the serialiser's problem — it happens once, in `split.py`, by largest remainder: leftover paise go to the largest fractional remainders, ties broken `(frac DESC, user_id ASC)` so identical input always produces an identical allocation. `SUM(paid) = SUM(owed) = amount` is asserted before anything is persisted.",
      },
      {
        n: "02",
        h: "Balances are derived, never stored.",
        p: "There is no `balance` column to drift out of sync. Balances are computed from the expense ledger on read, and debt simplification runs on top of that. It costs a query and it removes a whole class of bug — the one where a half-failed write leaves two people disagreeing about what they owe and no way to tell which of them is right.",
      },
      {
        n: "03",
        h: "The server never touches the money.",
        p: "Settlement builds a `upi://pay?…` intent and hands it to the phone. The user pays in their own UPI app, comes back, and confirms; the counterparty confirms or disputes. Squared Up is a ledger with a deep link, not a payment processor — which is the difference between shipping this and needing a licence to ship it. Manual settlement is the fallback when someone has no VPA on file.",
      },
      {
        n: "04",
        h: "Outsiders get 404, not 403.",
        p: "Every group-scoped read and write requires active membership, and a non-member gets 404 rather than 403 so group ids cannot be found by enumeration. Expenses are visible to their group; personal ones only to the creator and participants. A settlement can only be confirmed or disputed by the two parties in it. `GET /users` returns only people you already know. The whole matrix is pinned in `tests/test_authz.py` rather than living in a reviewer's memory.",
      },
      {
        n: "05",
        h: "Idempotency keys on every mutation.",
        p: "Mobile networks retry, and a retried “add expense” must not create a second expense. An `Idempotency-Key` header on mutating requests means a replay returns the stored response and creates nothing new. That is invariant I9, and it is a test rather than an assumption.",
      },
      {
        n: "06",
        h: "Invited placeholders and real accounts are the same user.",
        p: "Invites are by phone number, normalised to E.164 and deduped, so the placeholder you invited last month and the account that later signs in with that number resolve to one identity. Get this wrong and balances fork silently — the worst failure mode a splitting app has, because nobody notices until settlement.",
      },
    ],
    proof: {
      p: "This is the part I would want to read first if I were reviewing someone else's payments code.",
      bullets: [
        "**Spec vectors.** The Core Domain Specification carries a §14 table of worked examples. Every one is a passing test in `tests/test_vectors.py`, so the spec and the code cannot disagree quietly.",
        "**Hypothesis property tests.** `tests/test_property.py` generates arbitrary amounts and participant sets and asserts what must hold for all of them: the allocation sums to the total, nobody is allocated negative paise, and re-running an allocation is stable.",
        "**Invariants I1–I9** are enforced in `core/services.py` and asserted **before** persist, not audited afterwards.",
        "**The authorization matrix is a test file** — `tests/test_authz.py` — not a convention that erodes.",
        "**The domain tests need no database.** `pytest tests/test_vectors.py tests/test_property.py` runs in about a second against pure functions, which is why nobody is ever tempted to skip them.",
        "**The API tests do use Postgres**, and they cover authz, membership, itemisation, categories, export, insights and hardening as separate suites rather than one god-file.",
      ],
    },
    scope: {
      built: [
        "Phone-OTP → JWT auth, registration and onboarding",
        "All five split types, multiple payers, expense create / edit / delete",
        "Balances, debt simplification and “Turn to Pay” fairness rotation",
        "UPI settle with confirm-after-pay and manual fallback",
        "Friends, group membership, activity feed, natural-language entry and auto-categorise",
        "Offline-ready PWA across 10+ screens, Dockerised deployment",
      ],
      deferred: [
        "Real SMS and Google/Apple OAuth — the seams exist (`core/sms.py`, stub buttons); a Twilio provider is already wired behind an env var",
        "Splitwise import, FX conversion, realtime WebSocket sync",
        "Hindi i18n strings, receipt OCR, bank linking, native apps",
      ],
    },
    shot: null,
  },

  {
    slug: "gitissue",
    name: "GitIssue",
    tag: "Spoken bug reports to GitHub issues",
    status: "Live · open source",
    card: [
      "Say what went wrong, and it writes the GitHub issue for you.",
      "It follows the **issue template** of your project.",
      "It checks its list of screen names against the code.",
      "It looks for **duplicates** first.",
      "Nothing goes to GitHub until you **tap Post**.",
    ],
    meta: [
      ["Stack", "Next.js · Supabase · Groq · Gemini"],
      ["Posting", "Only after you approve"],
      ["Tests", "Vitest · Playwright · Lighthouse"],
    ],
    links: { live: "https://report-git-issue.vercel.app", repo: "https://github.com/raghavg27/gitissue" },
    lede:
      "A tester finds a bug on a phone and has to type a long report on a small keyboard. GitIssue lets them say it, then writes the issue the way that the repository asks for it.",
    problem: [
      "Good bug reports take effort. They need steps, the screen, the device and the format that the maintainers want. On a phone, many of these are left out, and the same bug is often reported twice.",
      "A model can write a tidy report from a few spoken words, but it can also invent a screen that does not exist. A report that looks sure and is wrong costs a developer more time than a short honest one.",
    ],
    approach: {
      p: [
        "You paste a repository link, or change `github.com` in the address of the page to the GitIssue address. You say or type what went wrong. You sign in with GitHub only when you want the draft.",
        "The analyze step reads the issue templates, the contributing rules, the matching screen files and the recent issues, and searches for duplicates at the same time. One AI call then ranks the duplicates and writes the draft. You read it, change it and post it.",
      ],
      diagram: `Spoken or typed report
   │
   ▼
/api/analyze        these run at the same time
   ├─ repo templates, rules, recent issues
   ├─ screen and route files that match the words
   └─ search of open and closed issues
   │
   ▼
One AI call         Groq first, Gemini as backup
   │  check the screen name list and the labels
   ▼
Preview             edit, or ask for a change
   │  you tap Post
   ▼
/api/post  ──►  new issue · comment · reopen · regression`,
    },
    decisions: [
      {
        n: "01",
        h: "Screen names are checked against the code.",
        p: "The model is told to use only names from the scanned code. The draft lists the screen names that it used, and a name stays in that list only if it appears in that code. Labels follow the same rule: only a label that the template or recent issues already use is kept.",
      },
      {
        n: "02",
        h: "Look for the bug before you report it again.",
        p: "Open and closed issues are searched first. For an open match you add your findings as a comment. For a closed match you reopen it if you have triage access or you opened it. If not, you comment or file a new issue marked as a possible regression.",
      },
      {
        n: "03",
        h: "One place writes to GitHub.",
        p: "Only `/api/post` creates, comments or reopens, and the app calls it only after you tap Post. The issue carries your name, so you have the last word.",
      },
      {
        n: "04",
        h: "A failed AI does not lose the report.",
        p: "Groq writes the draft first and Gemini is the backup, with a limit of 20 seconds for each call. If both fail, the draft holds the template of the repository and your own words, and you can edit and post it.",
      },
      {
        n: "05",
        h: "Protect the GitHub token.",
        p: "The token is encrypted with AES-256-GCM before it is stored. It sits in a table that only the server can read.",
      },
      {
        n: "06",
        h: "Ask for sign in late.",
        p: "You can open a repository and describe the bug first. The app asks for GitHub access only when it needs it, and your draft stays in the browser through the sign in.",
      },
    ],
    proof: {
      p: "The app posts under the name of a real person, so each step before the post is tested.",
      bullets: [
        "**Unit tests** cover the draft rules, duplicate choices, templates, encryption and rate limits.",
        "**Database tests** run the migrations and check them.",
        "**End-to-end tests** with Playwright cover accessibility, security and use without JavaScript.",
        "**CI on every push** runs lint, type check, unit tests, build and end-to-end tests.",
        "**A Lighthouse budget** for speed is checked with one command.",
        "**Rate limit keys are hashes**, so no raw IP address or user ID is stored in that table.",
      ],
    },
    scope: null,
    shot: null,
  },

  {
    slug: "steno",
    name: "Steno",
    tag: "Writing standard for AI prose",
    status: "Shipped · on sale",
    card: [
      "A writing guide that helps AI text read like a person wrote it.",
      "Use it as a **checklist** while you write.",
      "Or use it to **edit** text that already sounds like a machine.",
      "It fixes the **big problems first**, then the small giveaways.",
      "I built the product, copy, brand and website **on my own**.",
    ],
    meta: [
      ["Ships as", "Claude skill · portable prompt"],
      ["Model", "One-time purchase"],
      ["Built", "Product · copy · brand · front end"],
    ],
    links: { live: "https://steno-ai.vercel.app", repo: "https://github.com/raghavg27/steno" },
    lede:
      "A product, not a repository. Steno is a writing standard that stops AI prose announcing itself — sold as a one-time purchase, with the rules, the copy, the brand, the landing page and the payment flow all built by the person who wrote the rules.",
    problem: [
      "Everyone can tell when something was written by a language model and almost nobody can say why. It is not grammar. It is inflated openers, the rule of three, participial padding, uniform sentence rhythm, em dashes at twice human density — a dozen habits the model reaches for when it has nothing specific to say.",
      "The advice that exists is vague: “write naturally”, “add personality”. Steno names twelve families of tells and gives each one a concrete substitution, so the fix is mechanical rather than a matter of taste you either have or do not.",
    ],
    approach: {
      p: [
        "Two artifacts. An instruction layer that sits in custom instructions, project instructions or a system prompt, so the model writes clean text from the start instead of you fixing it afterwards — shipped in four versions for ChatGPT, Claude projects and styles, a short variant for character limits, and a per-message variant for any chat. And a skills file that runs as an editing pass over text you already have, in the Claude Skills format, working as a plain prompt if you do not use skills.",
      ],
      diagram: null,
    },
    decisions: [
      {
        n: "01",
        h: "Two hard constraints hold the whole thing together.",
        p: "Nothing invented, nothing dropped. An edit changes how the prose reads, never what it says. That single rule is what makes the standard safe to run over someone else's copy, and it is why the editing pass returns text unchanged when the text is already clean instead of finding something to do.",
      },
      {
        n: "02",
        h: "Tiered rules, not a flat checklist.",
        p: "Fixing em-dash density in a paragraph that has no stance is polish applied to a broken thing. The tiers force structure and stance first and leave cosmetic tells last, so the pass cannot produce prose that is locally clean and globally empty.",
      },
      {
        n: "03",
        h: "No claim about beating detectors.",
        p: "Detector scores move and none of them publish their method, so any promise about them is a promise you cannot keep. Steno targets the part a writer can actually control — the patterns that make a human reader stop and think a bot wrote this. Refusing the easy marketing claim is the reason the honest one is worth something.",
      },
      {
        n: "04",
        h: "No app, no login, no subscription.",
        p: "The product is text. Payment runs through Buy Me a Coffee — card or UPI — files unlock on the page as soon as it clears, and a copy goes to email. Wrapping an account system around it would have added a database, a support surface and a churn problem, for no benefit to anyone buying it.",
      },
      {
        n: "05",
        h: "The site is written in the standard it sells.",
        p: "Three long-form guide pages double as the SEO surface and as the proof. If the copy read like AI output, the product would be its own counter-example — which is a useful kind of pressure to put on your own landing page.",
      },
    ],
    proof: {
      p: "The demonstration is the landing page, and it is falsifiable in one click.",
      bullets: [
        "**A live before/after the visitor can toggle.** On the full sample: 11 tells found, 118 words became 51, every claim kept.",
        "**Hand-written HTML and CSS**, no build step and no dependencies — original SVG logo mark rendered out to a full favicon and app-icon set.",
        "**Structured data for Product, FAQ, Article and breadcrumbs**, plus a sitemap and crawl rules that admit assistant bots.",
        "**The Open Graph card is generated from source HTML** rather than hand-edited in an image tool, so it regenerates instead of drifting.",
        "**Deployed on Vercel** with clean URLs, an explicit cache policy and security headers.",
      ],
    },
    scope: null,
    shot: null,
  },

  {
    slug: "equity-crew",
    name: "Equity Crew",
    tag: "Multi-agent equity research",
    status: "Shipped · open source",
    card: [
      "A team of AI agents that researches a stock for you.",
      "**Four agents** study the company numbers, the news, price trends and similar companies at the same time.",
      "**Two more agents** then combine the findings and make the call.",
      "You get a **BUY, HOLD or SELL** call with a confidence score.",
      "You also get a **PDF report**.",
    ],
    meta: [
      ["Stack", "Python · CrewAI · OpenRouter · EXA"],
      ["Agents", "6 defined · 4 run in parallel"],
      ["Output", "Validated schema + PDF report"],
    ],
    links: { live: null, repo: "https://github.com/raghavg27/equity-crew" },
    lede:
      "An LLM that says “BUY” is worthless. An LLM that says BUY at 0.78 confidence, with a 12-month target, two named reasons and two named risks — and gets retried when it fails to produce them — is at least something you can argue with.",
    problem: [
      "Every “AI stock analyst” demo is one prompt over a price feed. The output is fluent and unfalsifiable: no sources, no structure, no way to separate a well-supported answer from a confident invention. That is a test-design problem before it is a modelling problem — if the output has no schema, there is nothing to assert against.",
      "So Equity Crew was built backwards from the assertion. Decide what a defensible recommendation must contain, make that a type, put a guardrail in front of the type, and only then work out which agents have to exist to fill it in.",
    ],
    approach: {
      p: [
        "Four independent crews run concurrently in a `ThreadPoolExecutor` — fundamentals, news, technicals, peers. Each writes a markdown artifact. A synthesis agent then reads all four, and an advisor agent turns the synthesis into a structured recommendation that has to survive a guardrail before anything downstream sees it.",
        "At the end of every run the system reports what parallelism actually bought — phase 1 wall-clock against an estimated sequential baseline — rather than claiming a number once in a README and never measuring it again.",
      ],
      diagram: `                 CLI  ·  main.py --stock SYRMA.NS
                          │
                 startup validation
                 env vars · symbol format · live API reachability
                          │
   ╔══════════════════════▼══════════════════════════════╗
   ║   PHASE 1 — four crews, ThreadPoolExecutor(4)       ║
   ╚══╤═══════════╤════════════╤════════════╤════════════╝
      │           │            │            │
 ┌────▼────┐ ┌────▼────┐ ┌─────▼─────┐ ┌────▼─────────┐
 │Financial│ │  News   │ │ Technical │ │    Peers     │
 │8 yfinance│ │ EXA     │ │ RSI MACD  │ │ LLM picks   │
 │tools     │ │ neural  │ │ BB SMA    │ │ 4–5 comps,  │
 │          │ │ search  │ │ volume    │ │ no hardcode │
 └────┬─────┘ └────┬────┘ └─────┬─────┘ └────┬─────────┘
      └────────────┴────────────┴────────────┘
                          │
   ╔══════════════════════▼══════════════════════════════╗
   ║   PHASE 2 — sequential                              ║
   ╚══════════════════════╤══════════════════════════════╝
                          │
              analyst   ·  no tools by design
                          │
              fin_expert ·  InvestmentRecommendation
                          │  ├─ action: BUY | HOLD | SELL
                          │  ├─ confidence: 0.0–1.0
                          │  ├─ target_price, current_price
                          │  ├─ reasons: ≥ 2
                          │  └─ risks:   ≥ 1
                          │
                 guardrail fails ──► CrewAI retries the task
                          │           with the error as feedback
                          ▼
              markdown artifacts + [SYMBOL]_Report.pdf`,
    },
    decisions: [
      {
        n: "01",
        h: "The output schema came before the agents.",
        p: "`InvestmentRecommendation` is a Pydantic model: a `Literal[\"BUY\",\"HOLD\",\"SELL\"]`, a confidence bounded to 0–1, a target and current price, at least two reasons and at least one risk. A guardrail function returns `(False, message)` when any of that is missing, and CrewAI re-runs the task with the message as feedback. The model does not get to decide what a complete answer looks like.",
      },
      {
        n: "02",
        h: "The synthesiser is given no tools, deliberately.",
        p: "The `analyst` agent has zero tools. It cannot go back and re-fetch; it has to reason from the structured phase-1 context it was handed. That keeps the synthesis step reproducible from its inputs, and it stops the agent papering over a gap in the data by quietly pulling more of it — which is exactly the behaviour that makes an agent's output impossible to review.",
      },
      {
        n: "03",
        h: "Technical indicators written from scratch.",
        p: "RSI, MACD, Bollinger bands, the 50/200 SMA cross and volume ratio are about forty lines of vectorised pandas rather than a TA library. One dependency fewer, and every number in the report traces to arithmetic that lives in this repo and is unit-tested directly in `tests/test_tools.py`. A borrowed indicator you cannot assert on is a number you are trusting for no reason.",
      },
      {
        n: "04",
        h: "Peers are chosen at runtime, not hardcoded.",
        p: "The sector analyst uses the model's own market knowledge to name four or five comparables, then pulls a compact valuation snapshot for each. No peer map to go stale, and it works for any ticker on any exchange — which matters when the same tool has to handle an NSE small-cap and a US mega-cap.",
      },
      {
        n: "05",
        h: "Failures are told to the operator, not the log.",
        p: "401s, 429s, agent timeouts and interrupts are caught and converted into a message that names the cause and the fix, with the traceback kept to the log file. `python main.py --validate` is the preflight: it checks credentials and live API reachability before a run spends twenty minutes and a token budget on something that was going to fail authentication at minute one.",
      },
      {
        n: "06",
        h: "Retry logic is fifteen lines, not a dependency.",
        p: "`_with_retry` wraps every yfinance call with exponential backoff — 1.5s, 3s, 6s — and every tool follows the same shape: validate input, retry, return structured JSON, or return a descriptive error string the agent can actually reason about. Agents recover from a legible error; they flail on a stack trace.",
      },
    ],
    proof: {
      p: "The agents are the interesting part and the tests are the part that makes them reviewable.",
      bullets: [
        "**`tests/test_tools.py`** asserts the RSI, MACD and Bollinger arithmetic against known series, with yfinance mocked — the maths is under test, not the network.",
        "**`tests/test_tasks.py`** tests the schema and the guardrail itself: a confidence of 1.4, a single reason and an empty risks list all have to be rejected.",
        "**`tests/test_validators.py`** covers symbol format, env-var presence and API resolution.",
        "**GitHub Actions** runs the suite on Python 3.11 and 3.12 on every push.",
        "**The guardrail is the runtime assertion.** Validation is not a test that runs in CI and then trusts production — it is in the path of every single recommendation the system emits.",
      ],
    },
    scope: null,
    shot: {
      src: "/work/equity-crew-report.png",
      w: 1120,
      h: 1589,
      portrait: true,
      alt: "Page one of a generated equity research report for SYRMA.NS, showing a green BUY recommendation badge, 78% confidence, current price and 12-month target, key reasons and key risks side by side, and a key financial metrics grid.",
      cap: "Page 1 of 15 from a generated run — SYRMA.NS, 01 May 2026. The badge, the confidence, the target and the reasons/risks columns are the guardrailed schema, rendered.",
    },
  },

  {
    slug: "git-guide",
    name: "Git Guide",
    tag: "Agentic RAG over GitLab docs",
    status: "Shipped · open source",
    card: [
      "A chat assistant that answers questions about GitLab.",
      "Every answer comes from the **official GitLab documents** and shows its sources.",
      "If the documents do not support an answer, it **throws the answer away**.",
      "It costs **nothing to run**.",
    ],
    meta: [
      ["Stack", "Python · CrewAI · ChromaDB · Streamlit"],
      ["Embeddings", "BAAI/bge-small · local CPU"],
      ["Cost", "$0 to operate"],
    ],
    links: { live: null, repo: "https://github.com/raghavg27/git-guide" },
    lede:
      "A documentation assistant that would rather say nothing than guess. Every answer is retrieved from GitLab's own docs, cited back to a source URL, and refused outright when retrieval cannot clear a relevance floor.",
    problem: [
      "Docs chatbots fail in one specific way: they answer. Ask about a feature that was removed two releases ago and a naive RAG pipeline finds something adjacent, and the model stitches it into fluent prose. The failure is silent — plausible, well-formatted, wrong, and indistinguishable from a good answer unless you already knew the answer, in which case you did not need to ask.",
      "So the design target was never “answer more questions”. It was “make the failure loud”: ground every claim, cite every source, and drop weak retrieval before the writer ever sees it.",
    ],
    approach: {
      p: [
        "Ingestion is a one-time phase — sparse-checkout the GitLab docs, chunk them header-aware, embed locally, persist to ChromaDB. Runtime is two CrewAI agents behind a router: a retriever with four search tools, and a synthesiser whose only job is to write from what it was given and cite it.",
        "The router is the cheap trick that pays for itself. Short or ambiguous queries go through the full pipeline; everything else skips straight to retrieval.",
      ],
      diagram: `User query
   │
   ▼
Smart Router
   ├─ under ~4 words / ambiguous ──► FULL pipeline
   │                                   intent classify ─┐ asyncio
   │                                   query rewrite  ──┘ .gather()
   └─ clear, 5+ words ──────────────► straight to retrieval
   │
   ▼
Retriever Agent  (CrewAI)
   semantic_search · filtered_search · multi_query_search
   ChromaDB cosine similarity · RRF fusion
   │
   │  heuristic validation: drop every chunk below 0.40 relevance
   │  (nothing clears it → no answer, which is the correct outcome)
   ▼
Synthesiser Agent  (CrewAI)
   writes only from surviving chunks · cites every claim
   flags deprecated features · never extrapolates
   │
   ▼
Cited answer + source URLs + route pill + response time`,
    },
    decisions: [
      {
        n: "01",
        h: "A relevance floor instead of a validator agent.",
        p: "The obvious design adds an LLM validator to judge whether the retrieved chunks support an answer. That costs five to eight seconds and adds another call that can itself hallucinate. Instead, chunks below 0.40 cosine relevance are dropped before the synthesiser ever sees them — a threshold, not an opinion. Answer quality held; the latency did not come back.",
      },
      {
        n: "02",
        h: "Route around the pipeline when it is not needed.",
        p: "A clear, well-formed question does not need intent classification and query rewriting; running them anyway is latency spent to reformulate something that was already fine. The router sends short or ambiguous queries through the full pipeline and everything else straight to retrieval, taking 30–50% off average latency.",
      },
      {
        n: "03",
        h: "The two pre-processing steps do not depend on each other.",
        p: "Intent classification and query rewriting are independent, so they run under `asyncio.gather()` instead of one after the other. Pre-processing went from roughly eight seconds to four. Cheap, and only visible if you look at what the steps actually need from one another.",
      },
      {
        n: "04",
        h: "Asymmetric embeddings, used asymmetrically.",
        p: "`BAAI/bge-small-en-v1.5` is trained with a query prefix — `Represent this sentence for searching relevant passages:` — that goes on the query and *not* on the documents. Getting that backwards costs retrieval accuracy and produces no error, no warning and no obvious symptom. It is exactly the kind of defect that only shows up if you read the model card instead of the quickstart.",
      },
      {
        n: "05",
        h: "Local embeddings and a free-tier LLM, so it stays up.",
        p: "Embeddings run on CPU and cache to disk, ChromaDB is a local persistent client, and the LLM is OpenRouter's free tier behind LiteLLM with three retries. Total operating cost is $0.00 — which is the reason this is a project you can still run today rather than a demo I took down when the bill arrived.",
      },
    ],
    proof: {
      p: "Grounding is not a claim in the README here; it is visible in the interface on every answer.",
      bullets: [
        "**Source chips on every answer**, linking back to the GitLab doc the claim came from. A claim without a citation is a defect you can see.",
        "**The relevance floor is the assertion.** If nothing clears 0.40, there is nothing to write from, and refusing is the correct behaviour rather than a bug to route around.",
        "**The synthesiser is instructed to flag deprecated features** and to never extrapolate past the retrieved chunks — the two failure modes that make a docs bot actively harmful.",
        "**Route and response time are surfaced per answer**, so a mis-routed or slow query is observable instead of something you infer from feel.",
      ],
    },
    scope: null,
    shot: {
      src: "/work/git-guide-app.png",
      w: 1600,
      h: 866,
      alt: "The Git Guide Streamlit interface: a dark sidebar showing the pipeline diagram from user query through smart router, retriever and synthesiser to a cited answer, alongside a chat panel answering a question about caching npm dependencies in GitLab CI.",
      cap: "The Streamlit UI. The sidebar carries the live pipeline; the chat carries source chips, the route the query took, and the time it took.",
    },
  },
];

// The AI-evaluation writeup is a case study but not a venture: it has no repo to
// link (client work) and does not belong in the Building grid. The writeup is
// itself the artifact for that work.
export const evaluation = {
  slug: "ai-agent-evaluation",
  name: "Evaluating AI coding agents",
  tag: "Test design for non-deterministic systems",
  status: "Current assignment · Handshake AI",
  card:
    "This is how I build test tasks for AI coding agents that give the same result every time. I also talk about which parts of my five years in testing still help when there is more than one right answer.",
  meta: [
    ["Role", "QA Engineer for AI Agent Evaluation (contract)"],
    ["Since", "March 2026"],
    ["Unit of work", "A task in Docker with a verifier"],
  ],
  links: { live: null, repo: null },
  lede:
    "For five years all my tests used one simple rule. If you run a test two times you get the same answer. Coding agents do not follow that rule. Most of what I know as a tester still works but first I had to change what a pass means.",
  problem: [
    "So the first thing you asked is why agents are hard to test. With normal software one input gives one correct output. That makes a test a simple check that two values are equal. An agent can give many correct outputs. Two agents can solve the same task in different ways with different commands and different files and both can be right. If I check the transcript I fail good work. If I check nothing I only measure a feeling.",
    "The second problem is worse to me because you cannot see it. When a run fails you do not know at first who is wrong. It can be the agent or it can be the environment. Maybe a network call was flaky or a file stayed behind from the last trial. Maybe the clock was off or a version moved. If I do not remove these things the score tells you about my setup and not about the model.",
  ],
  approach: {
    p: [
      "You also asked what I actually make. I make tasks and each task has four parts which always go together. There is a written spec and a Docker environment. There is a reference solution and a set of automated tests that decide pass or fail. If one part is missing it is not an evaluation. It is only a story.",
      "The reference solution is not there as documentation. It is the control. I run the tests against a solution that I know is good. If the tests fail on it then the tests are wrong and not the agent. I find that out before anyone blames the agent for my mistake.",
    ],
    diagram: `task/
├── spec.md            what the agent must do in plain words
│                      the way a real ticket would read
│
├── environment/
│   └── Dockerfile     pinned base image
│                      pinned dependencies
│                      a clean container for each trial
│                      no network while the agent works
│
├── solution/          the reference solution which shows
│                      the task can be solved and which
│                      the tests run against first
│
└── tests/             the verifier
                       checks the result and the files
                       never the transcript or the route
                       same result every run or it does not ship`,
  },
  decisions: [
    {
      n: "01",
      h: "How do I check the work when there is more than one right way?",
      p: "I check the result and not the steps. When the agent stops my tests look at what is true. Does the endpoint give back the right shape? Does the file have the right content? Did the process exit clean and did the migration run? I do not care which commands got it there. This lets two good approaches both pass and a wrong result still fails. It is the same idea as when you test behaviour and not the implementation.",
    },
    {
      n: "02",
      h: "How do I make the results the same every time?",
      p: "I do not hope for it. I build it. I pin the base image and the version of every dependency. The agent gets no network while it works. Each trial gets a clean container and nothing carries over from the last run. I take out every cause of change that is not the agent. So when a run fails it can only mean one thing.",
    },
    {
      n: "03",
      h: "What kind of cases do I write?",
      p: "I aim at the places where agents really break. One is a long task where the agent loses track halfway through. Another is when the agent guesses the state of the environment and does not check it. The third is how it recovers when a tool call fails. I write boundary and negative and exploratory cases for these. A task that only tests the happy path tells you nothing new because the model was already trained on happy paths.",
    },
    {
      n: "04",
      h: "What do I do with a flaky test?",
      p: "To me a flaky test is a broken test. If a test fails one run in twenty it is worse than no test. It turns noise from the environment into a score and the score looks real. So I fix the flake or I pull the task out. I do not run it again and again until it goes green.",
    },
    {
      n: "05",
      h: "How do I know a task is not too easy or too hard?",
      p: "I use the reference solution to measure it. If every agent passes a task with no effort it tells you nothing. If no agent can pass it that also tells you nothing. The reference shows how much work the task really is. That way my set has easy and hard tasks and does not all sit at the easy end which is what happens when you only write what is quick to write.",
    },
  ],
  proof: {
    p: "The last thing you asked was what still works from normal testing and what does not. Here is my honest list.",
    bullets: [
      "**Still works:** boundary analysis and negative cases and equivalence partitioning. I still ask what the inputs really look like before I write a single check.",
      "**Still works:** I treat the test environment like production code. It is pinned and you can reproduce it. Someone reviews it and someone owns it.",
      "**Still works:** I do not trust a green run that I never saw fail. If a test has not shown that it can fail it is not proof of anything.",
      "**Does not work:** exact match checks. There is a set of right answers and not only one value.",
      "**Does not work:** one run as proof. The agent does not give the same output each time so the pass or fail rule must stay stable across many runs. Only then does one result mean something.",
      "**New for me:** the reference solution as a control on the tests. It is the closest thing I have to a unit test for the test.",
    ],
  },
  scope: null,
  shot: null,
};

// Every case study, in reading order. `/work` lists these; `/work/[slug]` routes them.
export const allStudies = [evaluation, ...caseStudies];

// -----------------------------------------------------------------------------
// The Building grid is a projection of `caseStudies`, so a card and its case
// study can never drift apart. `live` / `repo` are null (not "") when absent.
// -----------------------------------------------------------------------------
export const building = {
  folioCount: caseStudies.length,
  link: { label: "All case studies", href: "/work", arw: "→" },
};

export const ventures = caseStudies.map((c) => ({
  slug: c.slug,
  name: c.name,
  tag: c.tag,
  status: c.status,
  desc: c.card,
  meta: c.meta,
  live: c.links.live,
  repo: c.links.repo,
  appStore: c.links.appStore,
  playStore: c.links.playStore,
}));

// Side projects. A small row under the Building grid, with no case study.
export const hobbies = [
  {
    name: "Song Hop",
    line: [
      "Paste a **song or album link**.",
      "Get the same music on Spotify, Apple Music and YouTube Music.",
    ],
    live: "https://song-stream-eta.vercel.app",
    repo: "https://github.com/raghavg27/song-stream",
  },
  {
    name: "Hisaab",
    line: [
      "A score book for **teen patti nights**.",
      "It records who owes what.",
      "It **moves no money**.",
    ],
    live: "https://hisaab-liart-kappa.vercel.app",
    repo: "https://github.com/raghavg27/hisaab",
  },
];

// -----------------------------------------------------------------------------
// The Systems band — the system-design showcase. Like `ventures`, it is a
// projection of `caseStudies`: the diagram and the decision headlines are read
// from the case study, so the two cannot drift apart. Only `concerns` (the
// chips) is written here, and each one names something the case study covers.
// -----------------------------------------------------------------------------
export const systems = {
  folio: "§ System design",
  intro:
    "Fast is only useful if the shape is right. Three of the systems above, drawn out — the boundaries, the data flow, and the decisions that hold them together. Each links to the full case study.",
  picks: [
    {
      slug: "squared-up",
      concerns: [
        "Modular monolith",
        "Framework-free domain core",
        "Idempotent mutations",
        "Derived, never stored, state",
        "Authz matrix as tests",
      ],
    },
    {
      slug: "equity-crew",
      concerns: [
        "Parallel fan-out",
        "Schema-first output",
        "Guardrail and retry loop",
        "Preflight validation",
      ],
    },
    {
      slug: "git-guide",
      concerns: [
        "Query routing",
        "Async pre-processing",
        "Relevance floor",
        "Local embeddings · $0 to run",
      ],
    },
  ],
};

export const systemDesigns = systems.picks.map(({ slug, concerns }) => {
  const c = caseStudies.find((s) => s.slug === slug);
  return {
    slug,
    name: c.name,
    tag: c.tag,
    concerns,
    diagram: c.approach.diagram,
    decisions: c.decisions.map((d) => d.h),
  };
});

export const roles = [
  {
    co: "Handshake AI",
    line: "I build Dockerised test environments that show how well AI coding agents plan, act and recover from their own mistakes.",
    role: "QA Engineer — AI Agent Evaluation (Contract)",
    dates: "Mar 2026 — Present",
    loc: "Remote",
    bullets: [
      "Designed end-to-end test scenarios for **AI coding agents** — each packaged as a reproducible **Dockerised environment** with a written specification, a reference implementation, and an automated verification suite defining objective pass/fail criteria.",
      "Applied **boundary, negative and exploratory testing** to surface agent failure modes in long-horizon planning, environment state handling, and recovery from failed tool calls.",
      "Enforced **determinism** and eliminated flaky verification so results measure agent capability rather than environment defects.",
      "Extended five years of test-design discipline to **non-deterministic systems**, where correctness is probabilistic and assertions must tolerate valid variation in approach while still catching wrong outcomes.",
    ],
  },
  {
    co: "Grey Orange",
    line: "I built automated regression suites for warehouse and robot software, which cut manual testing effort by 60 to 70 percent.",
    role: "Software Engineer — QA / SDET",
    dates: "Sep 2025 — Dec 2025",
    loc: "Gurugram, India",
    bullets: [
      "Owned end-to-end sprint QA — planning, test design, automation, defect tracking and retrospectives — landing **on-time releases** with improved defect containment.",
      "Built automated regression suites for warehouse and robot workflows in **PyTest, Selenium, Playwright and Page Object Model**, cutting manual effort **60–70%**.",
      "Ran performance and load testing for high-throughput bulk operations with **JMeter** and REST API testing, validating SLA compliance under peak load.",
      "Published pipeline metrics to **Grafana** for coverage, failure-trend and release-readiness visibility across stakeholders.",
      "Triaged nightly automated pipelines — isolating flaky tests and coordinating fixes via JIRA — reducing false positives **25%**.",
    ],
  },
  {
    co: "Shway",
    line: "I built the social events app from zero and shipped it to the App Store and Google Play, where real people use it to meet up. I own it end to end, I cut the city page list from 1,394 milliseconds to 63, and I act on live user feedback.",
    role: "Software Engineer — Quality Assurance",
    dates: "Jun 2023 — Sep 2025",
    loc: "Remote",
    bullets: [
      "Led functional, system and regression testing across **iOS and Android** using manual QA plus Selenium/Appium — **zero critical production defects** across releases.",
      "Ran end-to-end API testing with Postman, RestAssured, Requests and Swagger, cutting backend defect leakage **40%**.",
      "Executed load testing for high-traffic flows with JMeter, improving response times under peak load **30%**.",
      "Designed an in-house data-driven automation framework (PyTest, Page Object Model) that reduced test maintenance **35%**.",
      "Integrated test execution into CI/CD with **Jenkins, Git, Docker and Kubernetes** for quality checks on every build.",
    ],
  },
  {
    co: "Yellow.ai",
    line: "I tested and signed off chatbot releases for enterprise clients before they went live.",
    role: "Customer Success Engineer",
    dates: "Jul 2021 — Jun 2023",
    loc: "Remote",
    bullets: [
      "Acted as **quality gatekeeper** for enterprise clients — owning pre-release validation, defect triage and go-live sign-offs for conversational workflows.",
      "Triaged incidents, set severity, and verified fixes in staging and production, lifting CSAT and reducing repeat incidents.",
      "Led technical UAT sessions with enterprise customers, converting business feedback into product improvements.",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Raghav was with us from the early days. He helped build Shway from scratch and never waited to be told what to do. If something needed building, he would figure it out and get it done. If we planned on doing 10 things, he would always end up doing 20!",
    name: "Nitin Singhal",
    role: "Founder & CEO, Shway",
    href: "https://in.linkedin.com/in/nitin-singhal-10s",
  },
  {
    quote:
      "Raghav is the kind of person you want on a team. He picked things up fast and asked the right questions. His work was always solid. Always approachable and easy to work with.",
    name: "Vaibhav Jayant",
    role: "Colleague & Senior Developer, Grey Orange",
    href: "https://in.linkedin.com/in/vaibhav-jayant",
  },
  {
    quote:
      "Customers trusted Raghav. If something broke, he would stay on it until it was fixed, and he explained things so clearly that even frustrated clients ended the call feeling looked after. He made my job a lot easier, honestly.",
    name: "Surbhi Daga",
    role: "Delivery Manager, Yellow.ai",
    href: "https://in.linkedin.com/in/surbhidaga",
  },
];

// Links to a page that Claude wrote about the owner. Rendered by ClaudeSays.
export const claudeSays = {
  folio: "§ A second opinion",
  intro:
    "I use Claude every day to build and to check my work. So I asked it a plain question: what do you make of the person you work with? Here is its answer, in its own words.",
  label: "Written by Claude",
  link: {
    label: "Read what Claude says about me",
    href: "https://claude.ai/artifact/Dx5FVMqTkF1ZMpoFXGyh9m",
    arw: "↗",
  },
};

export const skills = {
  note:
    "Full-stack, end to end: the interface, the API, the data, the AI layer, and the test-and-deploy chain that keeps it all running.",
  education: {
    school: "SRM Institute of Science and Technology",
    detail: "B.E. Computer Engineering · 2017–2021",
  },
  groups: [
    {
      h: "Frontend",
      items: ["Next.js", "React", "GSAP · ScrollTrigger", "Lenis", "three.js", "Framer Motion", "HTML / CSS"],
    },
    {
      h: "Backend",
      items: ["Python", "Django / DRF", "Node.js", "JavaScript", "REST / OpenAPI"],
    },
    {
      h: "Data",
      items: ["PostgreSQL", "Supabase", "Redis", "Vector DBs · ChromaDB", "MongoDB / NoSQL"],
    },
    {
      h: "AI",
      items: [
        "Claude Code · skills · MCP",
        "Sub-agents · context engineering",
        "Agentic RAG",
        "CrewAI multi-agent",
        "Embeddings",
        "LLM / agent evaluation",
      ],
    },
    {
      h: "Testing & Automation",
      items: [
        "Playwright",
        "Maestro",
        "PyTest · Hypothesis",
        "Selenium · Appium",
        "JMeter",
        "Postman / RestAssured",
      ],
    },
    {
      h: "DevOps & Delivery",
      items: [
        "Docker",
        "Kubernetes",
        "GitHub Actions · Jenkins",
        "Vercel",
        "Grafana",
        "JIRA · TestRail",
      ],
    },
  ],
};
