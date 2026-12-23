---
name: test-plan
description: Turn a ticket and its test cases into a staged test plan with estimates. Use when the user asks for a test plan, scope, or estimates for a task.
---

# Test plan

1. Use `templates/TEST_PLAN.md`.
2. State what's in and out of scope.
3. Lay out the stages: branch (API / core logic), main (API + UI), production (smoke + key
   end-to-end paths).
4. List the test cases covered on each stage, with a status marker (⬜ / 🟡 / ✅ / ❌).
5. Estimate each stage. Be generous on the branch (analysis + first run are the expensive part).
6. Pull the relevant entries from `templates/RISK_PATTERNS.md` and note how each is covered.
7. Show the plan for review before posting it anywhere.
