# Private delivery worksheet

**Intake.** Record authorization owner, staging environment, dates, agreed retention/deletion date, budget, expected outcomes, three flows or fewer, exclusions, desktop/mobile matrix and scope of a single retest. Obtain explicit permission for each flow. Keep actual client records outside this package.

**Setup.** This version executes only the synthetic local fixture. For a future staging engagement, confirm non-production ownership, synthetic data, approved disposable test accounts, test-mode payments and no customer records. Agree on reset/cleanup and stop conditions. If any prerequisite is missing, mark blocked. A staging adapter requires separate implementation and approval.

**Run.** Record build, date, run ID and elapsed time. Confirm profile coverage. Inspect confirmations and persisted state after reload. Distinguish missing/skipped results from passes and recovered retries from clean passes.

**Verify.** Reproduce an observation through normal UI steps. Compare expected and observed state, crop the relevant evidence, inspect for identifiers, and record the human reviewer and date privately. Only the human reviewer can verify and assign final impact: critical flow blocked (journey cannot finish), degraded with workaround (journey remains possible), cosmetic (presentation only). Keep ambiguous evidence unconfirmed.

**Retest.** Record changed build and baseline, replay the agreed case on both profiles, document fixed/still failing/inconclusive per profile. Preserve the baseline. If a run is missing or a retry recovers, label it inconclusive.

**Before manual delivery.** Confirm authorization, recipient, human signoff, synthetic or approved redacted evidence, captions, exclusions and scoped retest status. Inspect the exact outgoing file. Exclude raw logs, browser state, traces, account data, credentials and private notes. Deliver privately only with explicit approval. Record the delivery date, then archive/delete per the agreed retention period.

**Pilot economics.** C$149 gross / 2.5 hours ≈ C$59.60 per hour before costs and taxes. Record minutes for intake ___, setup ___, run ___, review/report ___, retest ___; total ___. Validate with one paid pilot. After three paid runs, compare total time and repeat demand before considering hosting, subscriptions or alerts.
