/**
 * ============================================================================
 * THE CUSTOMIZATION SURFACE — this is the single source of truth for ALL page
 * copy. Every visible string on the page comes from this object; components
 * in components/ are never edited per-application.
 *
 * This build: Gaby Bendersky applying for the Product Manager role at
 * Riskified (Tel Aviv). Tone rules:
 *
 * - Confident and specific. Every claim traces to a real fact from the CV.
 * - Echo the target company's own public vocabulary — sparingly, ~once each.
 *   (Here: "outsmarting risk", "approve more legitimate transactions",
 *   "frictionless", "real time", "trust".) Echo, don't parrot.
 * - Never fabricate metrics, employers, dates, or affiliation. Always framed as
 *   "applying for", never "joining". Company facts come from public reporting.
 * ============================================================================
 */

export type NavLink = { label: string; href: string; external?: boolean };
export type StatementSegment = { text: string; solid?: boolean };
export type Act = {
  period: string;
  label: string;
  title: string;
  argument: string;
};
export type FitRow = { requirement: string; evidence: string };
export type Stat = { value: string; label: string };
export type ApproachCard = { title: string; body: string };

export const content = {
  // --- Identity (mostly stable across applications) ---------------------------
  name: "Gaby Bendersky",
  email: "gabrielbendersky82@gmail.com",
  linkedin: "https://www.linkedin.com/in/gaby-bendersky/",
  portfolio: "https://gabybendersky.click/",
  location: "Tel Aviv, Israel",

  // --- Per-application targeting ---------------------------------------------
  company: "Riskified",
  role: "Product Manager",
  // Public URL the site will live at. Update to the real Vercel domain after the
  // first deploy so OG/social link previews resolve correctly.
  siteUrl: "https://gaby-for-riskified.vercel.app",
  seoDescription:
    "Gaby Bendersky's application for the Product Manager role at Riskified — AI products shipped to production, a product line grown past 50% of company ARR, record enterprise retention, and a career spent on one question: what makes people trust a product.",

  // --- Nav --------------------------------------------------------------------
  nav: {
    links: [
      { label: "The trust question", href: "#arc" },
      { label: "The role", href: "#role" },
      { label: "Approach", href: "#approach" },
      { label: "Portfolio", href: "https://gabybendersky.click/", external: true },
    ] as NavLink[],
    cta: "Get in touch",
  },

  // --- Hero -------------------------------------------------------------------
  hero: {
    eyebrow: "An application for the Product Manager role at Riskified",
    headlineLead: "Your product decides who to trust in milliseconds.",
    headlineAccent: "I've spent my career on what makes trust last.",
    // Small line beside the avatar. Genuine hook: the role is based in Tel Aviv.
    locationNote: "Tel Aviv, Israel — where this role is based",
    subhead:
      "I'm Gaby — a Product Manager at Zencity, where I shipped a conversational AI assistant and agent system to production (40% more usage, 90% returning users) and led Surveys, the product line behind 50%+ of company ARR. Before that: record-setting enterprise customer success. Since my social-psychology days I've chased one question — what makes people trust a product. Riskified answers it at a scale I want to work at.",
    ctaPrimary: "Email me",
    ctaSecondary: "Why I fit ↓",
  },

  // --- Statement (the big fade-text beat) ------------------------------------
  statement: {
    segments: [
      { text: "Any fraud tool can say no. The hard product problem is saying " },
      { text: "yes", solid: true },
      { text: " — approving more legitimate customers, in real time, by " },
      { text: "outsmarting risk", solid: true },
      { text: "." },
    ] as StatementSegment[],
  },

  // --- Ask (the AI chatbot section) ------------------------------------------
  ask: {
    heading: "Ask me what a recruiter would ask.",
    blurb:
      "This assistant answers as me — fit, gaps, the hard questions. It's a working AI product I shipped for this application, grounded only in my real CV.",
    placeholder: "Ask me what a recruiter would ask…",
    suggestions: [
      "Why is Gaby a fit for a PM role at Riskified?",
      "Has he shipped machine-learning products before?",
      "What's his biggest gap for this role?",
      "Why Riskified, specifically?",
    ],
  },

  // --- Arc (the career-as-proof section; three tonal cards) ------------------
  arc: {
    heading: "A career built on the trust question.",
    acts: [
      {
        period: "2012 — 19",
        label: "Consultant · Lotem/Kaveret, Edna Pasher",
        title: "Turning institutional complexity into decisions",
        argument:
          "Strategic planning for Israel's Ministries of Health and Interior — the scoping, metrics, and prioritization half of product management, practiced on institutions that don't move on instinct.",
      },
      {
        period: "2020 — 23",
        label: "Senior Enterprise CSM · Zencity",
        title: "Owning outcomes for the most risk-averse customers on earth",
        argument:
          "Chicago PD, the City of Phoenix, the London Met — organizations where a wrong call makes headlines. I was measured on keeping their trust, and I set the company retention record.",
      },
      {
        period: "2023 — now",
        label: "Product Manager, AI · Zencity",
        title: "Machine learning shipped as product, not promise",
        argument:
          "A conversational assistant, MCP integrations, and an agent system in production — built with engineering and data science, measured hard: 40% more usage, 90% of users returning.",
      },
    ] as Act[],
    closing:
      "Product management at Riskified sits exactly where those three meet: evidence over instinct, enterprise customers with real money on the line, and ML delivered as product.",
  },

  // --- FitMap (posting requirements → evidence) ------------------------------
  fitMap: {
    heading: "The role, point by point.",
    intro: [
      "Your posting, matched line for line to evidence from shipping AI products and serving demanding enterprise customers.",
      "Every claim traces to real work. Nothing theoretical.",
    ],
    rows: [
      {
        requirement: "Help merchants maximize revenue — approve more legitimate transactions",
        evidence:
          "I've been measured on revenue outcomes, not shipped features: Surveys, the product line I led, grew into 50%+ of Zencity's ARR, and my AI products lifted overall product usage 40%.",
      },
      {
        requirement: "Own the vision and roadmap for your product domain; define KPIs for success",
        evidence:
          "Owned Surveys end-to-end — vision, roadmap, KPIs — and expanded it into law enforcement with a tailored trust-and-safety solution. I define the metric first, then let it argue with my roadmap.",
      },
      {
        requirement: "Collaborate closely with engineering and data science on ML models",
        evidence:
          "My last three shipped products were ML products built shoulder-to-shoulder with data science: an agent system for cross-module summaries, a conversational assistant, and AI classification of open-text survey responses at scale.",
      },
      {
        requirement: "Collect and prioritize problems across CS, account managers, and integrations",
        evidence:
          "I spent three years on the other side of that table as a senior enterprise CSM. Survey Benchmarking started as customer signal I surfaced in CS and ended as a product driving multi-module adoption.",
      },
      {
        requirement: "Work closely with customers across their lifecycle",
        evidence:
          "Trusted advisor to police chiefs, mayors, and city managers — including through live public incidents — with the highest average annual retention in company history to show for it.",
      },
      {
        requirement: "Keep fraudsters out without compromising the customer experience",
        evidence:
          "That balance — rigor without friction — is the product I keep building: a conversational AI that 90% of users came back to, and trust-and-safety surveys that communities actually answer.",
      },
    ] as FitRow[],
  },

  // --- Proof (the metrics band) ----------------------------------------------
  proof: {
    stats: [
      { value: "40%", label: "more product usage from the AI system I shipped" },
      { value: "90%", label: "of users returned to the conversational AI" },
      { value: "50%+", label: "of company ARR from the product line I led" },
      { value: "#1", label: "highest average annual retention in company history" },
    ] as Stat[],
    footnote:
      "All numbers from my work at Zencity (2020–present), serving US & UK government and law-enforcement customers.",
  },

  // --- Approach (working-style cards) ----------------------------------------
  approach: {
    heading: "How I'd operate.",
    intro:
      "Riskified runs on data science and merchant obsession. Here's how that matches the way I already work.",
    cards: [
      {
        title: "Evidence over instinct",
        body:
          "An MA in social psychology taught me how people decide; SQL on Databricks and Amplitude keep me honest about it. My roadmap arguments come with data attached.",
      },
      {
        title: "Trust is the product",
        body:
          "I built trust-and-safety products for police departments — where the output is literally a measure of public trust. Fraud decisioning is the same discipline: get the trust call right, at scale, every time.",
      },
      {
        title: "Customer signal in, product out",
        body:
          "The CS-to-PM path means I don't guess what merchants would say — I've sat in those rooms. The best products I've shipped started as signal from an account I owned.",
      },
      {
        title: "Builder, not just spec-writer",
        body:
          "I build daily with Claude Code, Cursor, v0, and n8n. This site — assistant included — is working software I shipped for this application.",
      },
    ] as ApproachCard[],
    closingLine:
      "The honest gap: I haven't worked in payments or fraud yet. What I bring is the craft that surrounds the domain — shipping ML products enterprises trust, defining the KPIs, and learning domains fast. And if you read this and think of a different PM opening on your team, I'd take that conversation too.",
  },

  // --- Contact ----------------------------------------------------------------
  contact: {
    heading: "Let's talk about saying yes",
    blurb:
      "If any of this reads like your next Product Manager, the fastest way to find out is a conversation. The assistant above can handle the screening questions — I'll handle the interview.",
  },

  // --- Footer -----------------------------------------------------------------
  footer: {
    disclaimer:
      "An independent job-application site made by Gaby Bendersky. Not affiliated with or endorsed by Riskified; the visual style is an homage for this application. Built with Next.js and the Claude API.",
  },
};

export type Content = typeof content;
