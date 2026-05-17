import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, "out");
fs.mkdirSync(outDir, { recursive: true });

export const buyerBrief = {
  buyer: "In The Loop",
  source: "HN Who is hiring contract post",
  sourceUrl: "https://news.ycombinator.com/item?id=47977166",
  contact: "humans@intheloop.engineering",
  requirement: "Senior consulting engineers for non-technical AI founders: review AI-generated code, fix architecture, ship production-ready systems, advise clearly, and do hands-on implementation.",
  stackSignals: ["Next.js", "TypeScript", "Python", "cloud providers", "AI-generated code review", "architecture review", "roadmap planning", "implementation"],
  commercialTerms: "Part-time/contract, 5-20 hours/week, market-rate contracting, typically $100-200/hour",
  firstMilestoneUsd: 950,
  paymentPolicy: "Send Stripe payment link only after In The Loop confirms a pilot review scope."
};

export function buildReviewProof(brief = buyerBrief) {
  const sampleMvp = {
    name: "AI founder MVP production-readiness review",
    founderClaim: "The prototype works locally, but we need it ready for real users and investor demos.",
    assumedStack: ["Next.js app router", "TypeScript", "Python worker", "LLM API", "Postgres", "Vercel"],
    reviewGoal: "Separate launch blockers from nice-to-have refactors and produce fixes a founder can understand."
  };

  const riskRegister = [
    { risk: "LLM output trusted as structured data", severity: "high", fix: "Add schema validation, retry/fallback path, and human-review state before external actions." },
    { risk: "No tenant-aware authorization boundary", severity: "high", fix: "Add org scoped queries and route-level authorization tests before onboarding users." },
    { risk: "Missing eval fixtures for core AI path", severity: "medium", fix: "Create deterministic fixtures for happy path, malformed output, missing context, and prompt injection." },
    { risk: "Founder-facing roadmap mixes bugs and product bets", severity: "medium", fix: "Split into launch blockers, retention bets, and investor-demo polish." },
    { risk: "No production observability", severity: "medium", fix: "Add request ids, model/cost logging, error taxonomy, and weekly review dashboard." }
  ];

  const deliverables = [
    "Production-readiness review memo with launch blockers ranked by customer impact",
    "Architecture patch plan with exact files/components to change",
    "AI safety/eval checklist for the founder's core workflow",
    "One small representative fix or test harness slice",
    "Founder-readable handoff: what ships now, what waits, what needs access"
  ];

  const acceptanceCriteria = [
    "The review separates must-fix launch blockers from optional refactors.",
    "Every high-severity issue has a concrete fix plan and validation method.",
    "The AI path includes deterministic eval fixtures and a human-review boundary.",
    "The handoff is readable by a non-technical founder and actionable by an engineer.",
    "No customer-facing send/post/payment action occurs without explicit approval."
  ];

  const milestone = {
    title: "AI MVP production-readiness review and first fix plan",
    priceUsd: brief.firstMilestoneUsd,
    duration: "2-4 working days after repo/demo access",
    paymentPolicy: brief.paymentPolicy,
    accessNeeded: ["repository or code export", "demo credentials or screen recording", "founder goals for next 30 days"],
    notIncluded: ["ongoing staff augmentation", "production deploy without access review", "customer outreach or payment-link sending"]
  };

  const outreach = [
    "Hi In The Loop team,",
    "",
    "I saw your HN post for senior consulting engineers helping non-technical AI founders take fragile MVPs to production. I built a small proof package around that exact workflow: review an AI-generated MVP, separate launch blockers from noise, and turn the review into an implementation plan a founder can understand.",
    "",
    "Proof package: https://github.com/gagan114662/intheloop-ai-mvp-review-proof",
    "",
    "The package includes a sample risk register, founder-readable acceptance criteria, AI eval/safety checks, and a first paid milestone outline for a production-readiness review plus first fix plan.",
    "",
    "If useful, the first scoped milestone would be: review one real founder MVP, identify the top launch blockers, create the patch plan, and implement or fixture one representative fix. I would only send a Stripe payment link after you confirm the pilot scope and acceptance criteria.",
    "",
    "Best,",
    "iPOP / Samantha"
  ].join("\n");

  return {
    generatedAt: new Date().toISOString(),
    goalComplete: false,
    brief,
    sampleMvp,
    riskRegister,
    deliverables,
    acceptanceCriteria,
    milestone,
    outreach,
    externalActionBoundary: "Proof package only. No email, application, Stripe link, customer action, or buyer contact is performed by this script."
  };
}

export function renderMarkdown(proof) {
  return [
    "# In The Loop AI MVP Review Proof",
    "",
    "Source: [" + proof.brief.source + "](" + proof.brief.sourceUrl + ")",
    "Contact route: " + proof.brief.contact,
    "",
    "## Buyer Requirement",
    "",
    proof.brief.requirement,
    "",
    "## Sample MVP Review Scenario",
    "",
    "- Founder claim: " + proof.sampleMvp.founderClaim,
    "- Assumed stack: " + proof.sampleMvp.assumedStack.join(", "),
    "- Review goal: " + proof.sampleMvp.reviewGoal,
    "",
    "## Risk Register",
    "",
    "| Risk | Severity | Fix |",
    "| --- | --- | --- |",
    ...proof.riskRegister.map((item) => [item.risk, item.severity, item.fix].join(" | ")),
    "",
    "## Deliverables",
    "",
    ...proof.deliverables.map((item) => "- " + item),
    "",
    "## Acceptance Criteria",
    "",
    ...proof.acceptanceCriteria.map((item) => "- " + item),
    "",
    "## First Paid Milestone",
    "",
    "- Title: " + proof.milestone.title,
    "- Price: USD " + proof.milestone.priceUsd.toLocaleString("en-US"),
    "- Duration: " + proof.milestone.duration,
    "- Payment policy: " + proof.milestone.paymentPolicy,
    "- Access needed: " + proof.milestone.accessNeeded.join("; "),
    "",
    "## Outreach Draft",
    "",
    proof.outreach,
    "",
    "## Boundary",
    "",
    proof.externalActionBoundary,
    ""
  ].join("\n");
}

if (import.meta.url === "file://" + process.argv[1]) {
  const proof = buildReviewProof();
  const jsonPath = path.join(outDir, "intheloop-ai-mvp-review-proof.json");
  const mdPath = path.join(outDir, "intheloop-ai-mvp-review-proof.md");
  fs.writeFileSync(jsonPath, JSON.stringify(proof, null, 2));
  fs.writeFileSync(mdPath, renderMarkdown(proof));
  console.log(JSON.stringify({
    status: "PASS",
    jsonPath,
    mdPath,
    buyer: proof.brief.buyer,
    contact: proof.brief.contact,
    milestoneUsd: proof.milestone.priceUsd,
    riskCount: proof.riskRegister.length,
    acceptanceCriteriaCount: proof.acceptanceCriteria.length,
    goalComplete: proof.goalComplete
  }, null, 2));
}
