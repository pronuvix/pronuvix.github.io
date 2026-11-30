# Zelunvo website — shared roadmap

Baseline 28 November 2026: main fcbd81bea3aa8e8be21b15224fdb58cd5845232b; governance PR #1 remains unmerged. Site validation 46130322121 passed before this roadmap change. No deployment was authorized at that baseline. On 30 November 2026 the user explicitly authorized development to resume for both website tasks. Temporary-branch implementation, commits, automated tests and PR preparation may proceed; PR #1 need not be merged first. Conditional website publication was subsequently authorized on 30 November 2026, only after global readiness; Contents and quality owns final integration and deployment.

| Priority | Owner | Next work / evidence required |
| --- | --- | --- |
| P1 | Design and experience | Implement a bounded homepage/hero and responsive improvement in PT-PT, EN, FR, ES on a temporary branch; validate and prepare a reviewable PR. Logo quality and visual evidence remain pending. |
| P1 | Content and quality | PR #2 (52e9b6a): consolidated platform availability, localized support EN/PT-PT/FR/ES with language-correct help/privacy links and preserved legacy support route; CI passed 46384855180/46384845832. PR #3 (24f55b9): consolidated onboarding, safe import and recovery without removing safeguards; CI passed 46384919278/46384911370. Review revised diffs and remaining FAQ/SEO; no public distribution links without evidence. |
| P2 | Design and experience | Product tour, illustrative or authorized real screenshots, direct device sync and backup visuals. |
| P2 | Design and experience | Prepare social profile/cover assets using the verified official Zelunvo symbol and approved brand; coordinate footer placement. |
| P2 | Content and quality | Verify Facebook and Instagram official profile URLs and prepare social links and structured metadata with Design; no unverified permanent URL or publication. |
| P2 | Content and quality | FAQ, import/migration, family scenarios, SEO, hreflang, sitemap and accessibility checks. |
| P3 | Both | Dark mode, responsive and visual acceptance; record actual browser evidence separately from static tests. |

Use short-lived branches from current main, check open PRs and roadmap before editing, record owner/scope/dependencies/status/evidence, avoid overlapping file ownership. Content and quality coordinates integration review; conditional approval for final merge and deployment has been granted; do not merge until global readiness is evidenced. Until governance PR #1 is approved, use its roadmap and AGENTS.md as coordination reference and update the roadmap there with concurrency protection, without merging. Do not create a parallel roadmap. The open PR is not a reason to suspend development or report repetitive status-only checks. Do not publish personal email, change DNS, invent prices or features. Preserve local financial data and direct authorized device synchronization messaging. Check code before claiming a gap; record blockers and advance independent work.

Publication gate: reconcile roadmap and PRs; pass available automated tests; verify navigation, links, four-language consistency, privacy/factual claims, responsive and accessibility evidence; verify HEAD and conflicts before final integration, then confirm deployment and public site. No app or social publication or DNS changes.

## Productivity checkpoint — 2026-11-30

Audit evidence: main fcbd81b unchanged since 28 November. PR #2 f380661 and #3 2480002 have passing CI; governance PR #1 prior HEAD 1d872f2 passed 46361391341/46361383741. Latest task reports: Content 07:38 no new changes, Design 08:13 no changes; no dedicated recent Design branch/PR found in the repository. No production deployment claimed. Design next: bounded homepage/hero/responsive PR. Content next: review PR #2/#3 and reconcile evidence, advance FAQ/SEO/accessibility, audit duplicate validation (push and pull_request triggers). Follow AGENTS.md productivity and recovery contract; report evidence, not commit counts as targets. Conditional final integration remains exclusively with Contents after all gates pass.

## Content corrective checkpoint — 2026-11-30

Owner: Content and quality (user-authorized direct corrective intervention after 08:41 audit). Production main remains fcbd81b; no merge or deployment. Review established repeated platform status, English-only support, duplicated guide paragraphs, and redundant push/PR CI for the same SHA. Changes:

| PR / revision | Delivered | Evidence / remaining work |
| --- | --- | --- |
| #2 / 52e9b6a | 4 download pages deduplicated; 4 localized support pages and preserved legacy route with language selector | CI passed 46384855180 (PR), 46384845832 (push). Review locale copy, sitemap/hreflang and incoming support links; support contact not published. |
| #3 / 24f55b9 | 4 guides consolidate account setup, import, reports and recovery; retain original records, balance comparison, optional backup and recovery key safeguards | CI passed 46384919278 (PR), 46384911370 (push); review revised copy. |
| #4 / 2372145 | Restrict push and pull_request targets to main; preserve workflow_dispatch, existing jobs and read-only permissions | PR CI 46384759947 passed. Old main continues duplicate triggers until integration; no premature production merge. Verify trigger behavior and required checks on integration. |
| #5 / b541876 | Extend existing Chromium script to 9 localized secondary sections, 2 widths, 2 color schemes, 144 configurations; 160 when localized support exists. Preserve 24 homepage configurations. Basic accessibility/navigation, image alt, link labels, keyboard focus, overflow and screenshots. | PR CI 46385078044 and push 46385069107 were in progress when observed. Verify terminal jobs/logs, fix real failures without weakening checks, inspect screenshots, and confirm 184 total configurations on combined source. This is not a full WCAG/manual visual audit. |

Next: (1) resolve actual PR #5 failures and review revised PRs #2–#5, (2) FAQ four languages, sitemap/hreflang/metadata and localized support entry points (coordinate shared homepage/footer with Design), (3) accessibility and responsive evidence on combined candidate, (4) reconcile readiness and integrate only under existing conditional publication authorization. Use Actions jobs/artifacts for browser evidence; deployments/pages endpoints are unsupported by the connector (INVALID_ARGUMENT), not a general development blocker. Verify final deployment by supported Actions evidence and public site when publication is actually authorized by global readiness. Do not invent a successful deploy. No DNS, app/social publication or personal email.
