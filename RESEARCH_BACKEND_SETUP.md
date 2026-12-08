# SMART SEVA AI — Research Backend Setup

**Status:** Backend route code has been added to the repository. It is not live until the site is deployed on a compatible Cloudflare Pages project and the required secrets are configured.

## Routes

- `GET /api/status` is implemented in `functions/api/status.js`. It reports whether required environment variables are present for each backend capability. It never returns secret values and does not make billable provider calls; a green configuration flag does not prove provider connectivity.
- `POST /api/research` is implemented in `functions/api/research.js`.
- `POST /api/chat`, `POST /api/document` and `POST /api/compare` are implemented in their matching files under `functions/api/`.

## Required server-side secrets

Configure these in the hosting provider's Pages project settings. Do not put them in `index.html`, browser JavaScript, GitHub commits, or public configuration files.

- `TAVILY_API_KEY` — search-provider API key.
- `OPENAI_API_KEY` — OpenAI API key for evidence-based answer drafting.
- `OPENAI_MODEL` — optional model override; defaults to `gpt-4.1-mini`.
- `ALLOWED_ORIGINS` — comma-separated exact website origins, such as `https://your-site.example`. Set this to the real production origin before enabling browser calls. Do not use `*`.

Provider accounts may require billing and usage limits. Review their current pricing and set provider-side spending limits before testing with real users.

## Request example

```json
{
  "question": "What official source explains the current leave rules?",
  "language": "en",
  "jurisdiction": "IN-PB",
  "as_of_date": "2026-12-08",
  "max_sources": 5
}
```

Send JSON to `/api/research` using a POST request. Supported language values are `pa`, `hi`, and `en`. The route returns `answered`, `insufficient_evidence`, `not_configured`, or a controlled error status.

## Current limitations

- The route uses search-result excerpts. It does not yet fetch and parse full original pages or PDFs. Request bodies are now size-checked after reading, dates are calendar-validated, and same-origin requests are accepted while other origins must be explicitly allowlisted.
- The answer cites retrieved sources using IDs such as `[S1]`; automated claim-to-citation validation is not yet implemented.
- Search results are ranked to prefer a maintained list of official-domain candidates (for example, selected Indian government, regulator and exchange domains). This is a domain-suffix heuristic, not a guarantee that a particular page is official, current or relevant. Users must open and verify original documents.
- The API response exposes `official_candidate` per source and `official_sources_count` so the interface can distinguish likely official-domain sources from other results.
- Rate limiting, persistent audit storage, monitoring, and a human-review queue still need to be added before public production use.
- The current frontend Research Brief Builder is still a manual notes tool; it has not yet been connected to this API.

## Safe deployment checklist

1. Deploy the repository as a Cloudflare Pages project with Functions enabled.
2. Add the secrets above through the hosting dashboard.
3. Set `ALLOWED_ORIGINS` to the exact deployed website origin.
4. Test with non-sensitive public questions only.
5. Open `/api/status` and confirm it reports configuration flags only; it must not expose secret values.
6. Confirm the no-key case returns `503 not_configured`, same-origin requests work, unapproved cross-origin requests are rejected, and provider failures do not produce fabricated citations.
7. Confirm API keys never appear in browser source, network responses, or repository files.
8. Add rate limiting and usage caps before allowing public access.
9. Run citation-quality and security tests before describing the feature as production-ready.

Never enter Aadhaar/PAN numbers, passwords, OTPs, bank details, or confidential employee records into research prompts.

## Document Intelligence and browser-side PDF/OCR

`POST /api/document` remains a text-only Cloudflare Pages Function in `functions/api/document.js`. The browser now provides a PDF extraction step before sending text to that endpoint.

- PDF.js 3.11.174 extracts selectable text in the browser. Pages with very little extractable text are rendered locally and passed to Tesseract.js 5 using English, Hindi and Punjabi language packs for OCR.
- File limit: 8 MB; page limit: 8; extracted text is capped at 45,000 characters. Larger PDFs must be split before processing.
- PDF parsing and OCR happen in the user's browser. Only after the user presses the analysis button is the extracted/pasted text sent to `/api/document` for AI analysis.
- PDF.js and Tesseract.js are loaded from public CDNs when needed. The feature requires an internet connection and may be slow or memory-intensive on older phones. If the CDN or OCR language data is unavailable, use a text-based PDF or paste text manually.
- OCR output can contain mistakes, especially with low-resolution scans, tables, stamps, handwritten text and mixed scripts. Always inspect and correct extracted text before analysis.
- The API still uses server-side `OPENAI_API_KEY`; request body is limited to 60 KB and document text to 45,000 characters. Same-origin requests are accepted; other origins require an exact entry in `ALLOWED_ORIGINS`.
- Document text is untrusted input; prompt-like instructions inside it must not be followed. Do not send Aadhaar/PAN numbers, bank details, passwords, OTPs or confidential employee records.
- The feature is committed in source but has not been verified in a deployed browser. Important legal and service matters require checking the complete original document and qualified human review.

## Rule & Circular Comparison Engine

`POST /api/compare` is a Cloudflare Pages Function that compares two user-supplied text excerpts.

- Frontend section: `#rule-circular-comparison`; backend: `functions/api/compare.js`.
- Each excerpt is limited to 22,000 characters; request body is limited to 52 KB with an actual byte-length check.
- Same-origin requests are accepted; cross-origin requests require an exact origin in `ALLOWED_ORIGINS`.
- Both excerpts are explicitly treated as untrusted data. The model is instructed to distinguish explicit wording from interpretation and to check for supersession/repeal/commencement language rather than assuming a later date automatically overrides an earlier order.
- The engine does not independently verify document authenticity, legal currency, full annexures, or whether an order has been formally superseded. Only pasted text is compared.
- Requires the same server-side `OPENAI_API_KEY` secret as Document Intelligence. It has not yet been verified in a deployed browser or with real policy examples. Human review remains necessary before relying on legal or employment conclusions.
