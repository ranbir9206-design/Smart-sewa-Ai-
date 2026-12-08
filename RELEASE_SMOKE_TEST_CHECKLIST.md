# SMART SEVA AI — Release Smoke-Test Checklist

Updated: 2026-12-08

## Purpose
This checklist separates automated repository checks from real browser and provider checks. A successful GitHub Actions run proves only that the automated checks in that workflow passed; it does not prove that every feature works in production.

## A. Deployment and basic navigation
- [ ] Open the published HTTPS site on desktop Chrome/Edge.
- [ ] Open the published HTTPS site on iPhone Safari.
- [ ] Confirm the page loads without a blank screen or fatal console error.
- [ ] Follow every primary navigation link and quick-access card.
- [ ] Use service search and confirm matching cards filter correctly.
- [ ] Switch Punjabi, English and Hindi; record any untranslated or incorrect text.

## B. Responsive layout and accessibility
- [ ] Check narrow phone width, tablet width and desktop width.
- [ ] Confirm no horizontal overflow or clipped buttons/forms.
- [ ] Use keyboard Tab/Shift+Tab; confirm visible focus.
- [ ] Activate the skip link and confirm focus moves to the main content.
- [ ] Confirm form controls have understandable labels and validation messages.
- [ ] Check contrast and text zoom at 200%.

## C. Local tools and privacy
- [ ] Test each calculator with normal, zero, negative and invalid inputs.
- [ ] Confirm outputs display assumptions and are described as estimates where applicable.
- [ ] Test letter/document generators and TXT export.
- [ ] Test Personal AI Memory only with non-sensitive sample notes.
- [ ] Confirm consent is required, notes remain in that browser, export works and delete/clear works.
- [ ] Do not enter passwords, bank details, identity numbers or confidential employment records during smoke tests.

## D. PWA and offline behaviour
- [ ] Confirm manifest loads without errors.
- [ ] Confirm service worker registers on the deployed HTTPS origin.
- [ ] Check install prompt on a supported browser; on iPhone Safari, verify Share > Add to Home Screen guidance.
- [ ] After one successful online visit, switch offline and confirm the cached app shell opens.
- [ ] Confirm API endpoints are not served from cache and that network-dependent features show a clear unavailable message.
- [ ] Restore network and confirm the app recovers.

## E. Backend and provider checks (only after secure configuration)
- [ ] Deploy the Pages Functions to a compatible Cloudflare Pages project.
- [ ] Set OPENAI_API_KEY and TAVILY_API_KEY as encrypted server-side secrets; never place them in frontend code or Git.
- [ ] Set ALLOWED_ORIGINS to the exact production origin if cross-origin use is required.
- [ ] Check GET /api/status; it reports secret presence only, not provider connectivity.
- [ ] Test /api/chat, /api/research, /api/document and /api/compare with harmless sample content.
- [ ] Confirm missing configuration returns a controlled not-configured response.
- [ ] Confirm disallowed origins, oversized bodies and malformed JSON are rejected.
- [ ] Confirm AI/research responses show uncertainty and source links where applicable.

## F. Launch gates
- [ ] Browser tests completed on at least one desktop and one iPhone.
- [ ] Accessibility and privacy review completed.
- [ ] Rate limiting, abuse monitoring and provider spending limits configured.
- [ ] Data retention, account deletion and incident-response procedures reviewed before accounts/cloud memory are enabled.
- [ ] Qualified reviewers validate HR, legal, medical and financial workflows before public reliance.
- [ ] Record test date, browser/device, tester, result and defect ticket for each failed item.

## Current known status
- Automated repository integrity checks are implemented in `tests/test_project_integrity.py`.
- The website is deployed through GitHub Pages when its deployment workflow succeeds.
- GitHub Pages serves the static site; it does not execute the Cloudflare Pages Functions in `functions/api/`.
- Live AI/research endpoints, cloud accounts, cross-device sync and external service integrations must not be called live until separately deployed, configured and end-to-end tested.
