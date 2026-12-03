# Handoff to Santos

Local branch feat/qabrew-pilot starts at QA Lab main 6c4799357d2d97c6a481a35a9685047b60392d58. Only tools/qabrew-pilot was added. The separate qabrew-site directory opens directly from its index.html. No remote writes or deployment.

Open sample/QABrew-synthetic-report.html first. Next smallest task: replay BK-02 yourself, compare the two captured statuses, then decide whether to verify the finding and assign business impact. The screenshots come from synthetic broken run 9756aa9d-1bfc-4332-b95b-94d1b15b2258 and the scoped comparison from retest 89b7c2bf-0a0f-45f1-97a9-3a3c6bf6db3b. The original evidence is retained in ignored .runs.

From this directory run npm ci, provision Chromium per README, then npm run typecheck, npm test, npm run qa:demo, npm run qa:demo:broken (expected exit 1), npm run qa:retest and npm run qa:report.

Verified on Node 24.22.3, Playwright 1.58.2 and local Chromium 158.0.8127.0. The matching browser CDN returned 403; the run used a temporary npm-supplied executable via CHROMIUM_PATH. Fixed full matrix: eight passes and two blocked receipt checks. Broken matrix: six passes, two BK-02 failures, two blocked. Fixed retest: BK-02 passed on desktop and mobile emulation; both confirmations survived reload. Typecheck and four unit tests passed. Static site passed local navigation, asset, no-form, no-script and overflow checks at 375 and 1280 CSS pixels. Physical devices, Safari, staging, payment processors and real clients are outside this verification.

Architecture: fixture.ts serves only a loopback demo; browser/ contains role-based tests; run.ts creates distinct evidence directories; reporter.ts and model.ts normalize results and constrain exposed data; report.ts renders Markdown. The offline drafting stub accepts only approved title variants. RUNBOOK.md covers future authorized staging operations, economics and manual delivery. No automated client target, hosting, commercial validation or human signoff yet.

To restore the portable handoff, unpack the ZIP outside QA Lab, clone QA Lab separately, create a new local branch at the base above, and run git apply --check /path/to/qabrew-pilot.patch followed by git apply /path/to/qabrew-pilot.patch. Keep qabrew-site alongside the clone. Review git status, run the checks, stage tools/qabrew-pilot and commit. If you later choose to publish the engine, inspect the staged diff, push your branch yourself and open a PR against main. Review the site separately before publishing.
