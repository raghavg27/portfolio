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
  heroNote: "Taking new projects. Available for full time roles. Remote and worldwide. Replies within a day.",
  footerNote: "Remote, worldwide · Independent contractor, invoiced from India.",
};

export const ticker = [
  { strong: "Taking new projects", rest: " · Open to full time roles", dot: true },
  { rest: "Websites · Web apps · AI automation · RAG chatbots" },
  { rest: "AI search (AEO) · Security audits · AI evaluation · Test automation" },
  { rest: "5 years of building · 7 products shipped" },
  { rest: "Delhi–NCR, India · Remote, worldwide" },
];

export const hero = {
  eyebrowLeft: "Full-stack & AI engineer",
  eyebrowRight: "Remote · Worldwide",
  lede:
    "I build products that **hold up in real use**. AI tools give me **speed**, and experience gives me **judgment**. AI now handles much of the code, so I care about the system around it. I look at how it is designed, who can see the data, how it holds up against attack, and whether users can **trust** it.",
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
    "I build the tests that decide whether an AI agent **really did the job**. Normal software gives the same answer every time you run it. AI coding agents do not. The hard part is to make sure that a failed run means **only one thing**.",
  anatomy: [
    { k: "Specification", v: "The task in plain words, the way a work ticket would arrive." },
    { k: "Environment", v: "A sealed Docker setup with fixed versions and **no internet** while the agent works." },
    { k: "Reference", v: "A solution that is known to work. It checks that the test itself is right." },
    { k: "Verifier", v: "A clear pass or fail based on the **result**, not on the steps the agent took." },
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
    line: "A **fast, custom website** for your business. One person designs and builds it, so what you approve is what goes live.",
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
    line: "Your **complete product**, from first idea to launch. It includes the screens, the server, the database and the testing.",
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
    line: "I use AI agents to **automate slow, repeated work** such as research and reports. I check their results so you can rely on them.",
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
    line: "A chatbot that **answers from your own documents**. It shows where each answer came from, and it does not guess.",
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
    line: "Get your site ready to be **found and quoted** by ChatGPT, Claude, Perplexity and AI search.",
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
    line: "I test your app **the way an attacker would**. Then I give you a clear list of what to fix first.",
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
    line: "Find out **how often your AI feature fails**, and where, before your customers do.",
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
    line: "Automated tests that **catch broken features** before every release. You ship faster with less manual checking.",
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
// The Method band: what happens to a project. Each step says what I do and what
// the client gets. `example` is optional.
// -----------------------------------------------------------------------------
export const method = {
  folio: "§ How I work",
  intro: "You always know **what is being built** and **how it is checked**.",
  steps: [
    {
      no: "Step 01 · Agree",
      h: "Agree on the goal.",
      p: "We decide what **“done”** means before I write code.",
      get: "A short written plan",
    },
    {
      no: "Step 02 · Build",
      h: "Build in small parts.",
      p: "I use AI to move faster, **one small part at a time**.",
      get: "A working version you can try early",
    },
    {
      no: "Step 03 · Check",
      h: "Test what must not fail.",
      p: "I test the parts that **matter most**, such as payments and logins.",
      get: "Proof that they work",
      example: { label: "Example: money rules in Squared Up", href: "/work/squared-up" },
    },
    {
      no: "Step 04 · Launch",
      h: "Go live and watch.",
      p: "I put it live and **watch for problems**.",
      get: "A live product and a list of what comes next",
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
      "Shway turns **“we should do something this weekend”** into a plan with people in it. I built it **from the first line of code** with a small team that I led, and took it to launch on **iOS and Android**.",
    problem: [
      "I **started from nothing**: no code, no database design and no release process. I led the engineers who built the app with me. I decided how the parts would fit together, checked the work and **wrote a large share of it myself**. At launch the final steps were mine: reliability, speed, sign-in, analytics, store releases and fixes on the live app.",
      "Leading and building at the same time meant **two jobs**. One was to keep several people moving on one product without breaking each other's work. The other was to be the person who answers when the live app does something strange.",
    ],
    approach: {
      p: [
        "People sign in with a phone number, Google or Apple. They post plans with a **place, a time and a limit on seats**. Others find them in a swipe feed and ask to join. The host approves, a **group chat** opens, and feedback and ratings follow the plan. A Pro subscription and one-time purchases bring in the money. In total there are about **50 screens**, about **150 server endpoints** and more than **35 data models**.",
        "The app has two parts: a **React Native** phone app and a **single Django server**. I chose one server on purpose. A small team needs one thing to deploy, one database to think about and clear ownership inside the code. **Seven Django modules** keep the areas separate. The same server process handles normal requests and live chat, so chat did not need a second service.",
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
        p: "Before, a failed profile load **signed people out**, whatever the cause. A server restart would have sent everyone who opened the app back to the login screen. Now only a rejected session (error 401) does that. For any other failure, the app **keeps you signed in**, says what happened, and tries again.",
      },
      {
        n: "02",
        h: "Stop asking so often.",
        p: "The app asked the server **three questions every 15 seconds** to decide which tabs needed a red dot. These checks were about **95% of all requests**. I replaced them with one request, sent only when something has probably changed. That happens when a notification arrives, a tab opens or you return to the app. A check every 90 seconds covers the rest. An open but unused app now sends about **94% fewer requests**, with no new live connection system.",
      },
      {
        n: "03",
        h: "Count queries, then prove the output did not change.",
        p: "I removed **repeated database queries** from the feed, the join request list, interests and the city page. On a copy of live data I compared old and new responses **byte for byte**, across **1,524 events** for the join request list. A faster response that is slightly different would break app versions that I cannot update.",
      },
      {
        n: "04",
        h: "Fix the photo before blaming the server.",
        p: "Photo uploads were slow. I measured them. The image service took one to three seconds, and the rest was a **3 to 10 MB camera photo** on a mobile network. The app now **shrinks photos to 1440px** and shows progress. I also made uploads go straight to Cloudinary. My numbers said this would not make them faster. I did it to keep photo traffic off a small web server.",
      },
      {
        n: "05",
        h: "Login over WhatsApp.",
        p: "SMS codes were expensive, so I moved phone login to **WhatsApp**. This meant I had to build what the paid service did before. That includes code expiry, limits on attempts and per network address, and a daily cost limit. A failed resend does not cancel the code you already have. People without WhatsApp can use Google or Apple.",
      },
      {
        n: "06",
        h: "One phone number, one account.",
        p: "Real people often have **two Google accounts and one phone number**. Linking never replaces a number or takes it from another account. It reports a **conflict** instead. If you match an existing account, you see a partly hidden email, so you know which account to prove. I found this by watching analytics, where someone failed the same step again and again.",
      },
    ],
    proof: {
      p: "These are **measured results**. App changes reach people when they update the app.",
      bullets: [
        "**Join requests screen:** database queries fell from **2,012 to 143**, and load time from **3.2s to about 0.55s** (135 requests, simulator).",
        "**City page group list:** from **1,394ms to 63ms** on a copy of live data, and the response size from **61 KB to 3 KB**.",
        "**Red dot checks:** from **12 requests a minute** for each open app to **under 1**.",
        "**Server response time:** half of all requests finish in **44ms**, and 95% in **71ms** (October 2026).",
        "**Tests:** about **400 server tests**, Jest tests for the app, and scripted Maestro tests on a real Android phone and an iOS simulator.",
        "**Watching the live app:** Sentry for errors in the app and server, and PostHog to track sign-up, plans, chat and purchases.",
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
      "People post the apps that they want, and developers build them. The hard part is to let a visitor with **no account** write to a public site, and still **trust** what the site shows.",
    problem: [
      "A person with an idea for an app has **no good place to put it**. A developer who wants something to build **does not know what people want**. A public list solves both, but only if adding to it takes a few seconds.",
      "A sign up form would **stop most visitors**. Without one, the same person can post again and again, vote many times or add spam. The site also shows developer links that nobody has checked, so it needs a **fair way** to say which links work.",
    ],
    approach: {
      p: [
        "A wish is **one sentence** of 20 to 200 characters. Each wish shows how many people want it, which developers are building it and what they finish. Developers sign in with GitHub. Visitors **do not sign in** at all.",
        "The browser sends **every change** to the Next.js server. The server checks who is asking and runs a database function. The function applies the rate limits and saves the change, so **the rules sit in one place**.",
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
        p: "The first time you post, the site puts a random token in an `httpOnly` cookie. The database keeps only a **scrambled copy** (a SHA-256 hash) of it. That is enough to allow **one me-too per device** on each wish, and to know which visitor posted a wish. If you only read, you get **no cookie**.",
      },
      {
        n: "02",
        h: "The browser never talks to the database.",
        p: "Database access rules are on for the tables, with **no permissions** granted. So the public key can **read and write nothing**. Every write goes through functions that only the server can run, and every read goes through the server.",
      },
      {
        n: "03",
        h: "Find duplicates by meaning.",
        p: "Two people often say the same wish in **different words**. A small AI model (gte-small) turns the text into numbers that capture its meaning. Before you post, you see up to **3 similar wishes** (similarity of 0.89 or more). You can add a me-too to one of them or post yours anyway. If this step fails, a simple text match takes over, because a suggestion must **never block a post**.",
      },
      {
        n: "04",
        h: "The people who asked decide if it works.",
        p: "A new link is marked **unverified**. The vote of the person who made the wish decides. If they do not vote, **3 votes** from people who added a me-too decide. A link that is voted down is hidden behind a warning.",
      },
      {
        n: "05",
        h: "A claim does not lock a wish.",
        p: "**Many developers** can claim the same wish. Claims do not expire, and a developer can post a link without a claim. So one person who claims a wish and then stops **cannot block** the others.",
      },
      {
        n: "06",
        h: "The database keeps the counts.",
        p: "The database itself updates the me-too, claim and link counts, and the status of each wish. The numbers **stay correct** even when many changes arrive at once, whatever code made them.",
      },
    ],
    proof: {
      p: "Anyone can write to this site, so the checks cover **abuse** as much as features.",
      bullets: [
        "**Unit tests** with Vitest cover input checks, votes, sign in, email and the bot check.",
        "**A quick database test** runs against a test database and undoes everything it did.",
        "**Rate limits** apply to each device, network and developer. A device can post **2 wishes a day** and a shared network **20**.",
        "**No stored IP addresses.** Rate limits use a scrambled copy that expires within one day.",
        "**Watching the live site:** Sentry for errors and PostHog for product analytics.",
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
      "Splitwise got worse, and it **never understood UPI**. Squared Up is the app I wanted. The most important part is the **money math**. It is a separate Python package that is tested on its own, before the web framework ever uses it.",
    problem: [
      "Splitting a bill is really a **rounding problem**. ₹1,000 split three ways is not ₹333.33 each. It is 33,334 paise, 33,333 and 33,333. A fixed rule must decide who gets the spare paisa, or the balances **slowly drift apart**. Splitwise handles this and hides it.",
      "What Splitwise does not handle is the **payment**. In India money moves over **UPI**. Other apps stop at “you owe Aarav ₹412” and leave you to chase it on WhatsApp. So the product idea is small: take the split all the way to a **ready-to-pay UPI request**. The engineering idea is that the money math must be **provably right**. People stop trusting a payments app that is only 99% right.",
    ],
    approach: {
      p: [
        "`backend/domain/` is a plain Python package that **does not depend on Django** at all. It takes numbers and returns numbers. The rest of the app asks it for every split and never does the math again. So money math happens in **exactly one place**, and there is exactly one place to test it.",
        "Everything above it is a **normal single web app**: phone code login, groups, expenses, balances and payments. The screens are a separate app that installs on your phone from the browser. One command (`docker compose up --build`) starts the database, the server and the screens.",
      ],
      diagram: `frontend-monzo/    React · Vite · Tailwind · installable PWA
       │
       │  fetch /api/v1   (JWT bearer, Idempotency-Key)
       ▼
backend/           Django + DRF - modular monolith
  core/            auth · directory · groups · expenses
                   balances · turn · settlements · AI entry
       │
       │  calls into, never re-implements
       ▼
backend/domain/    pure Python - zero Django imports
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
        h: "Money is a whole number, or it is a bug.",
        p: "Every amount is stored as **whole paise**, everywhere: in the request, the math, the database and the response. There are **no decimal numbers** and no currency library. Rounding happens **only once**, in `split.py`. Spare paise go to the people with the largest leftover fraction, and ties follow a fixed order. So the same input **always gives the same result**. The app checks that total paid equals total owed **before it saves anything**.",
      },
      {
        n: "02",
        h: "Balances are derived, never stored.",
        p: "There is **no saved balance** that can fall out of step. Balances are worked out from the list of expenses each time you look, and then debts are simplified. This costs one database query. It removes a whole type of bug, where a half-saved change leaves two people disagreeing about what they owe.",
      },
      {
        n: "03",
        h: "The server never touches the money.",
        p: "To settle up, the app builds a UPI payment link and **hands it to your phone**. You pay in your own UPI app, come back and confirm. The other person confirms or disputes. Squared Up **records** payments and does not process them, so it does not need a payments licence. If someone has no UPI ID saved, you can record the payment by hand.",
      },
      {
        n: "04",
        h: "Outsiders get 404, not 403.",
        p: "Only **active members** can read or change a group. Others get **“not found” (404)** instead of “not allowed”, so nobody can discover which groups exist. Group expenses are visible to the group. Personal ones are visible only to the creator and the people in them. Only the two people in a payment can confirm or dispute it. You can only search for people you already know. All these rules are **written as tests** in `tests/test_authz.py`.",
      },
      {
        n: "05",
        h: "Safe retries on every change.",
        p: "Mobile networks often **send the same request twice**. A repeated “add expense” must **not create a second expense**. Each change carries a unique key, so a repeat returns the first answer and creates nothing new. A test proves this.",
      },
      {
        n: "06",
        h: "An invite and the later account are the same person.",
        p: "You invite people by **phone number**, written in one standard format. So the person you invited last month and the account that later signs in with that number are **one identity**. If this goes wrong, balances split in two without anyone noticing until it is time to pay.",
      },
    ],
    proof: {
      p: "If I were reviewing someone else's payments code, **this is what I would read first**.",
      bullets: [
        "**Worked examples.** The written rules include a table of examples. **Every example is a passing test**, so the document and the code cannot quietly disagree.",
        "**Random input tests.** A tool called Hypothesis makes up many amounts and groups of people. It checks that the shares always add up to the total, nobody gets a negative amount, and the same input gives the same result.",
        "**Nine safety rules** are checked **before** anything is saved, not afterwards.",
        "**The access rules are a test file** (`tests/test_authz.py`), so they cannot slowly be forgotten.",
        "**The money tests need no database.** They run in about a second, so nobody is tempted to skip them.",
        "**The server tests do use a real database.** Access, groups, itemised bills, categories, export, insights and security each have their own test set.",
      ],
    },
    scope: {
      built: [
        "Phone code login, sign-up and first-time setup",
        "All five ways to split, more than one payer, and add, edit or delete expenses",
        "Balances, simpler debts and a fair “Turn to Pay” order",
        "UPI payment with confirmation after you pay, or record it by hand",
        "Friends, groups, activity feed, typing an expense in plain words and automatic categories",
        "Works offline, installs on your phone, more than 10 screens, ready to deploy with Docker",
      ],
      deferred: [
        "Real SMS and Google or Apple login. The code is ready for them, and Twilio can be switched on with a setting.",
        "Import from Splitwise, currency exchange and live updates between phones",
        "Hindi language, receipt scanning, bank linking and native apps",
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
      "A tester finds a bug on a phone and has to type a long report on a tiny keyboard. GitIssue lets them **just say it**. Then it writes the issue **the way the project asks for it**.",
    problem: [
      "Good bug reports **take effort**. They need steps, the screen, the device and the format the project owners want. On a phone, many of these get left out, and the same bug is often **reported twice**.",
      "An AI can write a tidy report from a few spoken words, but it can also **invent a screen** that does not exist. A report that sounds sure and is wrong **costs a developer more time** than a short honest one.",
    ],
    approach: {
      p: [
        "You paste a project link, or change `github.com` in the page address to the GitIssue address. You **say or type** what went wrong. You sign in with GitHub only when you want the draft.",
        "The app reads the issue templates, the project rules, the matching screen files and recent issues. It looks for **duplicates** at the same time. One AI call then ranks the duplicates and **writes the draft**. You read it, change it and post it.",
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
        p: "The AI is told to use only names **found in the code**. The draft lists the screen names it used, and a name stays in that list only if it appears in the code. Labels follow the same rule: only labels already used by the template or recent issues are kept.",
      },
      {
        n: "02",
        h: "Look for the bug before you report it again.",
        p: "The app searches **open and closed issues** first. For an open match you add your findings as a comment. For a closed match you can reopen it if you have permission or you opened it. If not, you comment or file a new issue marked as a possible return of the old bug.",
      },
      {
        n: "03",
        h: "One place writes to GitHub.",
        p: "Only one part of the app (`/api/post`) can create, comment or reopen. It runs **only after you tap Post**. The issue carries your name, so **you have the last word**.",
      },
      {
        n: "04",
        h: "If the AI fails, you do not lose the report.",
        p: "One AI service (Groq) writes the draft, and a second (Gemini) is the **backup**. Each call has a limit of 20 seconds. If both fail, the draft holds the project template and **your own words**, and you can edit and post it.",
      },
      {
        n: "05",
        h: "Protect the GitHub token.",
        p: "Your GitHub access key is **encrypted** (AES-256-GCM) before it is saved. It sits in a table that only the server can read.",
      },
      {
        n: "06",
        h: "Ask for sign in late.",
        p: "You can open a project and describe the bug **first**. The app asks for GitHub access only when it needs it, and your draft stays in the browser while you sign in.",
      },
    ],
    proof: {
      p: "The app posts under **a real person's name**, so every step before posting is tested.",
      bullets: [
        "**Unit tests** cover the draft rules, duplicate choices, templates, encryption and rate limits.",
        "**Database tests** apply each database change and check it.",
        "**Full journey tests** with Playwright cover accessibility, security and use without JavaScript.",
        "**Automatic checks on every code change** run code checks, tests and a build.",
        "**A speed limit** for the pages is checked with one command.",
        "**Rate limit records are scrambled**, so no plain IP address or user ID is stored there.",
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
      "Steno is a writing guide that stops AI text from **sounding like AI**. It is a **real product** with a one-time price. I wrote the rules and also built the copy, the brand, the website and the payment steps.",
    problem: [
      "Most people can tell when an AI wrote something, but **few can say why**. It is not the grammar. It is habits such as grand openings, lists of three, padded phrases, sentences that all sound alike and too many long dashes. An AI falls back on them when it has **nothing specific to say**.",
      "The usual advice is vague, such as “write naturally” or “add personality”. Steno names **twelve groups of warning signs** and gives each one a **clear replacement**. So you fix them by following steps, not by having good taste.",
    ],
    approach: {
      p: [
        "You get **two things**. The first is a set of instructions you add to your AI tool, so it **writes clean text from the start**. It comes in four versions: ChatGPT, Claude projects and styles, a short one for character limits, and one to paste into any chat. The second is a skill file that **edits text you already have**. It works with Claude Skills, or as a plain prompt.",
      ],
      diagram: null,
    },
    decisions: [
      {
        n: "01",
        h: "Two rules that never bend.",
        p: "**Nothing is invented and nothing is dropped.** An edit changes how the text reads, never what it says. This rule makes it safe to use on someone else's writing. If the text is already clean, Steno **leaves it alone**.",
      },
      {
        n: "02",
        h: "Rules in order of importance.",
        p: "Fixing punctuation in a paragraph with **no point of view** only polishes something broken. So structure and point of view are fixed **first**, and small surface habits **last**.",
      },
      {
        n: "03",
        h: "No promise to beat AI detectors.",
        p: "AI detector scores keep changing, and none of them explain their method. Any promise about them **cannot be kept**. Steno works on what a writer **can control**: the habits that make a reader think a bot wrote this.",
      },
      {
        n: "04",
        h: "No app, no login, no subscription.",
        p: "The product is **just text**. You pay once through Buy Me a Coffee, by card or UPI. The files **unlock right away**, and a copy goes to your email. An account system would have added a database, support work and cancellations, with no benefit to buyers.",
      },
      {
        n: "05",
        h: "The site is written in the standard it sells.",
        p: "Three long guide pages help people find the site in search, and they **prove the product works**. If the copy sounded like AI, the product would disprove itself.",
      },
    ],
    proof: {
      p: "The proof is on the home page, and you can **check it in one click**.",
      bullets: [
        "**A before and after switch** you can try. On the full sample, Steno found **11 warning signs** and cut **118 words to 51**, with every claim kept.",
        "**HTML and CSS written by hand**, with no extra tools. It has an original logo and a full set of browser and app icons.",
        "**Search engine details** for the product, questions, articles and page paths, plus a site map and rules that let AI bots read the site.",
        "**The social sharing image is made from code**, so it can be rebuilt and does not fall out of date.",
        "**Hosted on Vercel** with clean web addresses, clear caching rules and security settings.",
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
      "An AI that only says “BUY” is **worth nothing**. One that says BUY with **78% confidence**, a 12-month target price, two reasons and two risks is something you can **argue with**. If it leaves any of these out, it has to try again.",
    problem: [
      "Most “AI stock analyst” demos are **one question** about price data. The answer reads well but you **cannot check it**. There are no sources and no fixed shape, so you cannot tell a good answer from a made-up one. This is a testing problem first. If the output has no fixed shape, there is **nothing to test**.",
      "So I built Equity Crew **backwards from the test**. First I decided what a good recommendation must contain. Then I made that a fixed format with a check in front of it. Only then did I decide which agents were needed to fill it in.",
    ],
    approach: {
      p: [
        "**Four agents work at the same time** on company numbers, news, price trends and similar companies. Each writes a short report. A fifth agent **combines** all four. A sixth turns that into a **recommendation**, which must pass a check before anything else can use it.",
        "After every run, the system **reports how much time** working in parallel saved. It does not just claim a number once and never check it again.",
      ],
      diagram: `                 CLI  ·  main.py --stock SYRMA.NS
                          │
                 startup validation
                 env vars · symbol format · live API reachability
                          │
   ╔══════════════════════▼══════════════════════════════╗
   ║   PHASE 1 - four crews, ThreadPoolExecutor(4)       ║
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
   ║   PHASE 2 - sequential                              ║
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
        h: "I designed the answer before the agents.",
        p: "The answer has a **fixed format** (`InvestmentRecommendation`). It needs **BUY, HOLD or SELL**, a confidence from 0 to 1, a target price and a current price, at least **two reasons** and at least **one risk**. If anything is missing, the agent gets the error message and **tries again**. The AI does not get to decide what a complete answer looks like.",
      },
      {
        n: "02",
        h: "The agent that combines the reports has no tools, on purpose.",
        p: "The `analyst` agent **cannot fetch anything**. It must reason from the four reports it was given. So the same inputs lead to a result you can check. It also **cannot hide a gap** in the data by quietly fetching more.",
      },
      {
        n: "03",
        h: "Technical indicators written from scratch.",
        p: "The price trend measures (such as RSI and MACD) are about **40 lines of my own code**, not an outside library. Every number in the report comes from math in this project, and **tests check it directly**. A number you cannot test is a number you trust for no reason.",
      },
      {
        n: "04",
        h: "Similar companies are picked fresh each time.",
        p: "An agent uses what the AI knows about the market to name **four or five similar companies**, then gets their key numbers. There is **no fixed list** to go out of date, and it works for any stock on any exchange.",
      },
      {
        n: "05",
        h: "Errors are explained to the user.",
        p: "Login errors, rate limits, timeouts and stops become **plain messages** that say the cause and the fix. The technical details go to a log file. `python main.py --validate` checks your keys and connections **before** a run spends twenty minutes and money on something that was going to fail.",
      },
      {
        n: "06",
        h: "Retrying takes fifteen lines of code.",
        p: "Every call for market data **retries after 1.5s, 3s and 6s**. Every tool checks its input, retries, and then returns clean data or a **clear error message**. An agent can recover from a clear error, but not from a wall of code.",
      },
    ],
    proof: {
      p: "The agents are the interesting part. The **tests** are what let you check them.",
      bullets: [
        "**`tests/test_tools.py`** checks the price trend math against known data, without using the internet.",
        "**`tests/test_tasks.py`** checks that bad answers are rejected, such as a confidence of 1.4, only one reason or no risks.",
        "**`tests/test_validators.py`** checks the stock symbol format, the settings and the connections.",
        "**GitHub Actions** runs the tests on Python 3.11 and 3.12 on every code change.",
        "**The check runs live.** It is not only a test during development. **Every recommendation** must pass it.",
      ],
    },
    scope: null,
    shot: {
      src: "/work/equity-crew-report.png",
      w: 1120,
      h: 1589,
      portrait: true,
      alt: "Page one of a generated equity research report for SYRMA.NS, showing a green BUY recommendation badge, 78% confidence, current price and 12-month target, key reasons and key risks side by side, and a key financial metrics grid.",
      cap: "Page 1 of 15 from a real run (SYRMA.NS, 01 May 2026). The label, confidence, target, reasons and risks come straight from the fixed answer format.",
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
      "A help assistant that would **rather say nothing than guess**. Every answer comes from GitLab's own documents and **links to its source**. If it cannot find good enough text, it **refuses to answer**.",
    problem: [
      "Chatbots for documents fail in one way: **they always answer**. Ask about a feature removed two versions ago, and a simple system finds something close and turns it into smooth text. The mistake is **silent**. It looks right, and you can only spot it if you already know the answer.",
      "So the goal was never “answer more questions”. It was **“make failure easy to see”**. Back every claim, show every source, and drop weak matches before the answer is written.",
    ],
    approach: {
      p: [
        "**Setup runs once.** It downloads the GitLab documents, cuts them into small pieces and saves them in a local search database. When you ask a question, **one agent finds** the matching pieces and **a second agent writes** the answer from them, with sources.",
        "A simple **router** saves time. Short or unclear questions get extra processing first. Clear questions go **straight to search**.",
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
        h: "A minimum score instead of a checking agent.",
        p: "The obvious design adds another AI to judge whether the text found supports an answer. That costs **five to eight seconds**, and that AI can also make things up. Instead, any piece that scores **below 0.40** for relevance is dropped. It is a fixed rule, not an opinion. Answer quality stayed the same without the delay.",
      },
      {
        n: "02",
        h: "Skip steps that are not needed.",
        p: "A clear question does not need to be classified or rewritten. The router gives extra steps only to short or unclear questions. This cut average waiting time by **30 to 50%**.",
      },
      {
        n: "03",
        h: "Run two steps at the same time.",
        p: "Working out the intent and rewriting the question **do not depend on each other**, so they run together. This step fell from about **eight seconds to four**.",
      },
      {
        n: "04",
        h: "Use the search model the way it was trained.",
        p: "The search model (`BAAI/bge-small-en-v1.5`) expects a short phrase in front of **questions only**, not documents. Getting this wrong makes search worse, with **no error or warning**. You only learn this by reading the model's notes, not the quick start guide.",
      },
      {
        n: "05",
        h: "Free to run, so it stays online.",
        p: "Search runs on an ordinary computer, the database is local, and the AI model is on **OpenRouter's free plan**, with three retries. The total running cost is **$0.00**. That is why you can still use this project today.",
      },
    ],
    proof: {
      p: "You can **see the sources** on the screen with every answer.",
      bullets: [
        "**Source links on every answer** take you to the GitLab page. A claim without a source is a problem you can see.",
        "**The minimum score is the safety check.** If nothing scores 0.40, there is nothing to write from, and refusing is the right thing to do.",
        "**The writing agent is told** to point out old features and never to go beyond the text it found.",
        "**The path and time are shown** for each answer, so you can see a slow or misdirected question.",
      ],
    },
    scope: null,
    shot: {
      src: "/work/git-guide-app.png",
      w: 1600,
      h: 866,
      alt: "The Git Guide Streamlit interface: a dark sidebar showing the pipeline diagram from user query through smart router, retriever and synthesiser to a cited answer, alongside a chat panel answering a question about caching npm dependencies in GitLab CI.",
      cap: "The app screen. The side panel shows how a question moves through the system. The chat shows the sources, the path taken and the time it took.",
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
    "For five years all my tests used one simple rule. If you run a test two times, you get **the same answer**. Coding agents **do not follow that rule**. Most of what I know as a tester still works, but first I had to change what a pass means.",
  problem: [
    "Why are agents hard to test? With normal software, one input gives one correct output. So a test is a simple check that two values are equal. An agent can give **many correct outputs**. Two agents can solve the same task with different commands and files, and both can be right. If I check the steps, I **fail good work**. If I check nothing, I only measure a feeling.",
    "The second problem is worse, because **you cannot see it**. When a run fails, you do not know at first who is wrong. It can be the agent or the environment. Maybe a network call failed or a file was left over from the last trial. Maybe the clock was off or a version changed. If I do not remove these things, the score tells you about **my setup**, not about the model.",
  ],
  approach: {
    p: [
      "What do I actually make? I make **tasks**, and each task has **four parts** that always go together. There is a written spec and a Docker environment. There is a reference solution and a set of automated tests that decide pass or fail. If one part is missing, it is not an evaluation. It is only a story.",
      "The reference solution is not there as documentation. **It checks the tests.** I run the tests against a solution that I know is good. If they fail on it, the **tests are wrong**, not the agent. I find that out before anyone blames the agent for my mistake.",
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
      p: "I check the **result, not the steps**. When the agent stops, my tests look at what is true. Does the endpoint give back the right shape? Does the file have the right content? Did the process exit cleanly, and did the database update run? I do not care which commands got it there. So two good approaches **both pass**, and a wrong result still fails.",
    },
    {
      n: "02",
      h: "How do I make the results the same every time?",
      p: "I do not hope for it. **I build it.** I fix the base image and the version of every dependency. The agent gets **no network** while it works. Each trial gets a **clean container**, and nothing carries over from the last run. I remove every cause of change that is not the agent. So a failed run can only mean one thing.",
    },
    {
      n: "03",
      h: "What kind of cases do I write?",
      p: "I aim at the places where **agents really break**. One is a long task where the agent loses track halfway. Another is when the agent guesses the state of the environment and does not check it. The third is how it recovers when a tool call fails. I write edge, negative and exploratory cases for these. A task that only tests the easy path tells you nothing new, because the model was already trained on it.",
    },
    {
      n: "04",
      h: "What do I do with a flaky test?",
      p: "To me, a test that fails at random is a **broken test**. If it fails one run in twenty, it is **worse than no test**. It turns noise into a score, and the score looks real. So I fix it or I remove the task. I do not run it again and again until it passes.",
    },
    {
      n: "05",
      h: "How do I know a task is not too easy or too hard?",
      p: "I use the reference solution to **measure it**. If every agent passes a task with no effort, it tells you nothing. If no agent can pass it, that also tells you nothing. The reference shows how much work the task really is. So my set has **easy and hard** tasks, not only the ones that are quick to write.",
    },
  ],
  proof: {
    p: "What still works from normal testing, and what does not? **Here is my honest list.**",
    bullets: [
      "**Still works:** edge values, negative cases and grouping similar inputs. I still ask what the inputs really look like before I write a single check.",
      "**Still works:** I treat the test environment like production code. It is pinned and you can reproduce it. Someone reviews it and someone owns it.",
      "**Still works:** I do not trust a green run that I never saw fail. If a test has not shown that it can fail it is not proof of anything.",
      "**Does not work:** exact match checks. There is a set of right answers and not only one value.",
      "**Does not work:** one run as proof. The agent does not give the same output each time, so the pass rule must stay stable across many runs.",
      "**New for me:** using the reference solution to check the tests. It is the closest thing I have to a test for the test.",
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
// The Systems band — the system-design showcase. `main` gets most of the space
// and `others` get one line each. Names are read from `caseStudies`. Every
// number in `main` must also be in its case study (a test checks this). Add a
// new project to `others`, or the test fails.
// -----------------------------------------------------------------------------
export const systems = {
  folio: "§ System design",
  intro:
    "I design the whole system: the app, the server, the data and the services around them. Shway is the largest, with **7,000+ registered users**. I measure how it behaves and I fix what is **slow or fragile**.",
  main: {
    slug: "shway",
    status: "Live on iOS and Android",
    stats: [
      ["7,000+", "registered users"],
      ["~150", "server endpoints"],
      ["35+", "data models"],
      ["44ms", "half of requests finish within this"],
      ["71ms", "95% of requests finish within this"],
    ],
    flow: [
      ["Phone app", "React Native, iOS and Android"],
      ["One server", "Django: requests and live chat"],
      ["Data", "PostgreSQL for records, Redis for chat"],
    ],
    outside: [
      ["Cloudinary", "Photos go straight from the phone"],
      ["WhatsApp", "Login codes"],
      ["Firebase", "Push notifications"],
      ["RevenueCat", "Payment updates"],
    ],
    decisions: [
      ["Speed", "On the join requests screen, database queries fell from **2,012 to 143**."],
      ["Load", "An open but unused app now sends about **94% fewer** requests."],
      ["Failure", "A server error **no longer signs people out**."],
      ["Trade-off", "**One server**, not many services, so a small team has one thing to deploy."],
    ],
  },
  others: [
    { slug: "squared-up", line: "Money is stored as whole numbers, so splits always add up." },
    { slug: "wishcode", line: "The browser never talks to the database." },
    { slug: "gitissue", line: "A second AI takes over if the first one fails." },
    { slug: "equity-crew", line: "Four AI teams research a stock at the same time." },
    { slug: "git-guide", line: "Text that does not match well enough is never used in an answer." },
  ],
};

const studyName = (slug) => caseStudies.find((c) => c.slug === slug).name;
export const mainSystem = { ...systems.main, name: studyName(systems.main.slug) };
export const otherSystems = systems.others.map((o) => ({ ...o, name: studyName(o.slug) }));

export const roles = [
  {
    co: "Handshake AI",
    line: "I build **test setups** that show how well AI coding agents plan, act and recover from their own mistakes.",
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
    line: "I built automated tests for warehouse and robot software. They **cut manual testing work by 60 to 70 percent**.",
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
    line: "I built the social events app **from zero** and shipped it to the **App Store and Google Play**, where real people use it to meet up.",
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
    line: "I tested chatbot releases for large companies and **approved them** before they went live.",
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
    "I use Claude every day to build and to check my work. So I asked it a plain question: **what do you make of the person you work with?** Here is its answer, in its own words.",
  label: "Written by Claude",
  link: {
    label: "Read what Claude says about me",
    href: "https://claude.ai/artifact/Dx5FVMqTkF1ZMpoFXGyh9m",
    arw: "↗",
  },
};

export const skills = {
  note:
    "I work on **every layer** of a product. That covers the screens, the server, the data, the AI parts, and the testing and release steps that keep it running.",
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
