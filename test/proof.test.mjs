import assert from "node:assert/strict";
import { buildReviewProof } from "../src/buildProof.mjs";

const proof = buildReviewProof();

assert.equal(proof.goalComplete, false);
assert.equal(proof.brief.buyer, "In The Loop");
assert.equal(proof.brief.contact, "humans@intheloop.engineering");
assert.equal(proof.milestone.priceUsd, 950);
assert.match(proof.brief.requirement, /non-technical AI founders/i);
assert.ok(proof.brief.stackSignals.includes("AI-generated code review"));
assert.ok(proof.riskRegister.length >= 5);
assert.ok(proof.riskRegister.some((item) => item.severity === "high"));
assert.ok(proof.acceptanceCriteria.some((item) => /non-technical founder/i.test(item)));
assert.match(proof.milestone.paymentPolicy, /after In The Loop confirms/i);
assert.match(proof.outreach, /not generic|exact workflow|Proof package/i);
assert.match(proof.externalActionBoundary, /No email/i);

console.log(JSON.stringify({
  status: "PASS",
  buyer: proof.brief.buyer,
  contact: proof.brief.contact,
  milestoneUsd: proof.milestone.priceUsd,
  riskCount: proof.riskRegister.length,
  acceptanceCriteriaCount: proof.acceptanceCriteria.length,
  goalComplete: proof.goalComplete
}, null, 2));
