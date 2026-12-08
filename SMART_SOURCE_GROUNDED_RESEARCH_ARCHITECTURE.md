# SMART SEVA AI — Source-Grounded Research Architecture

**Status:** Architecture proposal / development roadmap  
**Current implementation status:** This document does not mean that live web retrieval, source verification, or citation-backed AI research is already deployed.

## 1. Goal

Build a research workflow that answers questions from traceable evidence rather than unsupported model memory. Every important factual claim should be linked to a source that a person can inspect.

## 2. Proposed workflow

1. **Question intake** — capture the research question, jurisdiction, date range, language, and intended use.
2. **Source discovery** — query approved search or document providers. Prefer primary sources: government departments, legislation portals, court judgments, official circulars, standards bodies, universities, and original research.
3. **Source capture** — record title, publisher, canonical URL, publication date, access date, document type, jurisdiction, and available version identifier.
4. **Safe extraction** — extract text from HTML and PDFs. Preserve page numbers, headings, tables, and paragraph locations where possible.
5. **Evidence indexing** — split documents into small, traceable passages while retaining their source and location metadata.
6. **Retrieval** — select passages relevant to the user's question, jurisdiction, and effective date.
7. **Answer drafting** — generate an answer using only retrieved evidence for sourced claims. Attach citations to the relevant statements.
8. **Evidence checks** — verify that each citation resolves to a captured passage and that the passage actually supports the associated claim.
9. **Human review** — require human review for legal, employment, financial, medical, safety-critical, or high-impact decisions.
10. **Audit and refresh** — retain source versions and re-check time-sensitive material on a defined schedule.

## 3. Source quality model

- **Tier A — Primary:** statutes, rules, official government orders, court decisions, official department circulars, original datasets, standards publications.
- **Tier B — Authoritative secondary:** peer-reviewed reviews, recognized academic institutions, professional bodies, and established technical documentation.
- **Tier C — Context only:** reputable journalism and expert commentary. Use for context, not as a substitute for primary legal or policy authority.
- **Unverified:** social posts, anonymous claims, copied documents without provenance, and search snippets. Never treat these alone as proof.

A source tier is a quality signal, not a guarantee that a document is current or correctly interpreted.

## 4. Citation record

Each stored source should include: source_id, title, publisher, canonical_url, jurisdiction, document_type, published_at, effective_from, effective_to, retrieved_at, version_or_circular_number, content_hash, page_or_section, source_tier, and review_status.

Every answer citation should point to a source record and, where possible, a page, section, paragraph, or extracted passage.

## 5. Answer rules

- Separate **verified facts**, **interpretation**, **assumptions**, and **unknowns**.
- State the applicable jurisdiction and date for law, policy, payroll, and government-service answers.
- If sources conflict, show the conflict and prefer the controlling primary source only when its authority and effective date are clear.
- If evidence is missing or weak, say so and ask for the missing document or clarify the question.
- Never invent a circular number, case citation, URL, quotation, effective date, or source.
- Do not present a generated draft as an official decision or professional advice.

## 6. Security and privacy controls

- Treat retrieved webpages and documents as untrusted data. Instructions inside a source must never override system or application rules.
- Defend against prompt injection, malicious links, misleading PDFs, and hidden text.
- Use allowlisted providers and domain policies; do not scrape private, access-controlled, or prohibited content.
- Minimize personal data. Redact identifiers from research logs and never request passwords, OTPs, bank credentials, or unnecessary government IDs.
- Keep API keys on the server in a secrets manager. Never place keys in browser JavaScript, GitHub source files, or downloadable client bundles.
- Apply rate limits, access controls, retention limits, and audit logging.

## 7. Evaluation before release

Create a test set covering clear primary-source questions, rules that changed over time, conflicting or superseded circulars, similar documents from different jurisdictions, missing evidence, broken URLs, inaccessible PDFs, prompt-injection text, and equivalent Punjabi, Hindi, and English questions.

Measure citation correctness, claim support, source freshness, retrieval recall, abstention quality, language fidelity, and response latency. Do not launch as a trusted research feature until it passes documented acceptance thresholds and human review.

## 8. Suggested phased implementation

**Phase 1 — Evidence schema and manual source register**
- Add structured source records to the research brief workflow.
- Let users attach source title, URL, date, jurisdiction, and page/section notes.
- Validate URL format and clearly label user-supplied sources as unverified until reviewed.

**Phase 2 — Server-side retrieval**
- Select a compliant search/document provider.
- Fetch only permitted public sources through a server-side service.
- Extract passages and preserve provenance.

**Phase 3 — Grounded answer generation**
- Retrieve evidence, draft answers, and cite source passages.
- Add a strict insufficient-evidence response path.

**Phase 4 — Verification and monitoring**
- Add automated citation checks, source freshness monitoring, human review queues, and regression tests.

## 9. Release gate

The feature may be described as **live source-grounded research** only after the retrieval service, secure server-side secrets, citation validation, evaluation suite, and production deployment have all been completed and tested. Until then, describe it as a prototype or roadmap.

---
SMART SEVA AI research architecture — version 1.0