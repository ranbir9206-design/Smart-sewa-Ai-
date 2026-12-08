# SMART SEVA AI — Consolidated Release Notes

Updated: 2026-12-08

## What is present in the repository

SMART SEVA AI is an India-first, multilingual service-support prototype with a longer-term international roadmap. The current repository includes a broad web interface and selected server-side AI endpoints.

### Employee, HR and public-service tools
- Employee HR case brief builder for employer, cadre, issue, applicable rule, evidence and next steps.
- Employee benefits estimator for user-entered gratuity/leave/pay-arrear assumptions. It is an estimate, not a legal eligibility decision.
- Trusted HR Knowledge Engine with a curated source-search selector and a source-grounded AI HR research request.
- HR policy research can be scoped to an explicit server-side domain allowlist; results are filtered again by exact hostname/suffix boundary on the server.
- Rule/circular comparison endpoint and document analysis endpoint.
- PDF text extraction/OCR support in the browser, with user review required.
- General public-service, grievance, legal-information and employee document preparation sections.

### Other areas in the interface
- Business, company and startup guidance; agriculture; music and film; share-market learning.
- Education, exam preparation, career planning and family tools.
- Document/PDF utilities, translation and voice tools, reminders and personal dashboard.
- Cyber safety, health/wellness information and future-technology research.
- Global country selector and research/innovation planning sections.

## Trusted HR AI request contract

The frontend sends a POST request to `/api/research` with:
- `question`: user question plus employer/cadre context
- `jurisdiction`: optional state or service jurisdiction
- `as_of_date`: optional ISO calendar date
- `language`: `pa`, `hi` or `en`
- `domain_scope`: `trusted_hr`
- `max_sources`: maximum requested source excerpts

The backend asks Tavily to search a curated HR domain list and independently rejects returned URLs outside that list. Allowed domains currently include DoPT, PersMin, Labour Ministry, EPFO, ESIC, India Code, e-Gazette, Punjab Government, BBMB, Department of Expenditure, Finance Ministry, PIB and CAG domains.

The allowlist is a technical source filter, not a legal certification. A domain match does not prove that a page is current, applicable to a specific employee, or an authentic circular. The AI response is based on retrieved excerpts; users must open original documents and verify amendments, effective dates, employer-specific adoption and cadre applicability.

## Required deployment configuration

For Cloudflare Pages Functions:
- `OPENAI_API_KEY` — server-side secret for AI responses.
- `TAVILY_API_KEY` — server-side secret for web research.
- `OPENAI_MODEL` — optional model override.
- `ALLOWED_ORIGINS` — optional comma-separated exact origins for approved cross-origin use.

Never put these secrets in frontend files or commit them to GitHub. Do not send secrets in ChatGPT messages.

## What is not yet verified or integrated

The repository code and automated integrity checks do not prove that a production site is deployed or that every feature works in a real browser. The following still require external access, provider credentials, permissions, additional engineering or operational testing:
- Live government/PSU/company HR databases and official notification feeds.
- Live market prices, brokerage, banking, payment or account integrations.
- Real job feeds, government application status APIs and verified company/farm datasets.
- User accounts, secure cloud database, cross-device synchronization and persistent audit logs.
- Production rate limiting, abuse monitoring, privacy review, accessibility review, load testing and disaster recovery.
- Full mobile/browser testing, OCR accuracy testing and end-to-end validation of each external integration.
- Global legal coverage: every country requires local sources, legal review and jurisdiction-specific implementation.

## Release discipline

Label each capability accurately as interface-only, local browser feature, backend implemented, externally configured, deployed, or live-tested. Never describe a feature as live until its deployment and end-to-end behavior have been checked. HR, legal, medical and financial outputs are informational support and require qualified human review.
