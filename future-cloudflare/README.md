# Future migration (not configured or active)

Current delivery is plain static HTML/CSS/JS with local exports. Preserve the GitHub Pages source, original branch and prior commit. No Cloudflare packages, accounts, secrets, DNS changes, or production jobs are needed to use the preview.

## Architecture
- Keep the public site as static assets. Use versioned Git source and the owner-reviewed dataset. The optional Worker serves a bounded read-only directory API; a parameterized query reads only a D1 public view. The Pages app does not call it.
- D1 tables retain community and category provenance, listing assertions and verification. The public view excludes non-public/draft/uncorroborated discovery records; location defaults community-only. Do not import discovery-only businesses into the Worker as published.
- Submit/claim/correct remains a local, non-sending demo. Future write flow: invite or rate-limit with privacy-reviewed controls, collect consent and the minimum proposed public fields, validate an authenticated representative via separately approved proof, then queue to a human reviewer. Do not auto-publish and do not collect identity documents. Restrict reviewer access, set retention periods and redaction/removal response rules, and log decisions. No write endpoints are deployed or enabled.
- Keep the current deterministic concierge grounded in a curated index with source links. If an AI provider is added later, keep keys in approved secret storage and never expose claimant data or allow public inputs to instruct privileged tools.

## Owner-approved migration checklist
1. Record GitHub Pages production URL, publishing source, live baseline commit, DNS records, uptime, and a documented rollback owner. No current Pages config changes.
2. Finalize media rights, data permissions, bilingual copy, listing policy, map/coordinate verification, real-device/screen-reader tests, a privacy review and free-quota estimates before even creating a Cloudflare preview.
3. After approval, copy this template to an active configuration in a separate environment. Select only public site assets for the worker assets directory, not repository history, private notes or SQL. Set an approved compatibility date and real D1 binding. Keep the account ID and credentials out of Git.
4. Run local migrations and shadow-import approved seed data in an isolated D1 binding. Compare language filters, row counts, source links and exact allowlisted fields with the Pages build. Export a backup and test a restore.
5. Run an opt-in staging deployment and complete performance, mobile install, accessibility, claims and security/privacy acceptance. Check free ceilings before launch; no upgrade or spend is assumed.
6. Ask for separate approval before changing production routing/DNS. Keep Pages reachable during cutover. Verify TLS, redirects, www/apex and direct links, then smoke-test. Roll back routing to the saved Pages configuration and retain the last known good database snapshot if checks fail.
