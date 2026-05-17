# In The Loop AI MVP Review Proof

Source: [HN Who is hiring contract post](https://news.ycombinator.com/item?id=47977166)
Contact route: humans@intheloop.engineering

## Buyer Requirement

Senior consulting engineers for non-technical AI founders: review AI-generated code, fix architecture, ship production-ready systems, advise clearly, and do hands-on implementation.

## Sample MVP Review Scenario

- Founder claim: The prototype works locally, but we need it ready for real users and investor demos.
- Assumed stack: Next.js app router, TypeScript, Python worker, LLM API, Postgres, Vercel
- Review goal: Separate launch blockers from nice-to-have refactors and produce fixes a founder can understand.

## Risk Register

| Risk | Severity | Fix |
| --- | --- | --- |
LLM output trusted as structured data | high | Add schema validation, retry/fallback path, and human-review state before external actions.
No tenant-aware authorization boundary | high | Add org scoped queries and route-level authorization tests before onboarding users.
Missing eval fixtures for core AI path | medium | Create deterministic fixtures for happy path, malformed output, missing context, and prompt injection.
Founder-facing roadmap mixes bugs and product bets | medium | Split into launch blockers, retention bets, and investor-demo polish.
No production observability | medium | Add request ids, model/cost logging, error taxonomy, and weekly review dashboard.

## Deliverables

- Production-readiness review memo with launch blockers ranked by customer impact
- Architecture patch plan with exact files/components to change
- AI safety/eval checklist for the founder's core workflow
- One small representative fix or test harness slice
- Founder-readable handoff: what ships now, what waits, what needs access

## Acceptance Criteria

- The review separates must-fix launch blockers from optional refactors.
- Every high-severity issue has a concrete fix plan and validation method.
- The AI path includes deterministic eval fixtures and a human-review boundary.
- The handoff is readable by a non-technical founder and actionable by an engineer.
- No customer-facing send/post/payment action occurs without explicit approval.

## First Paid Milestone

- Title: AI MVP production-readiness review and first fix plan
- Price: USD 950
- Duration: 2-4 working days after repo/demo access
- Payment policy: Send Stripe payment link only after In The Loop confirms a pilot review scope.
- Access needed: repository or code export; demo credentials or screen recording; founder goals for next 30 days

## Outreach Draft

Hi In The Loop team,

I saw your HN post for senior consulting engineers helping non-technical AI founders take fragile MVPs to production. I built a small proof package around that exact workflow: review an AI-generated MVP, separate launch blockers from noise, and turn the review into an implementation plan a founder can understand.

Proof package: https://github.com/gagan114662/intheloop-ai-mvp-review-proof

The package includes a sample risk register, founder-readable acceptance criteria, AI eval/safety checks, and a first paid milestone outline for a production-readiness review plus first fix plan.

If useful, the first scoped milestone would be: review one real founder MVP, identify the top launch blockers, create the patch plan, and implement or fixture one representative fix. I would only send a Stripe payment link after you confirm the pilot scope and acceptance criteria.

Best,
iPOP / Samantha

## Boundary

Proof package only. No email, application, Stripe link, customer action, or buyer contact is performed by this script.
