# SMART SEVA AI

India-first multilingual digital support platform for employees, families, students, organisations and the public. Initial interface languages: Punjabi, Hindi and English, with a long-term goal of responsible country-by-country expansion.

## Current website modules

- Government and private employee guidance
- Salary, savings, leave, increment, DA/HRA, pay-estimate and retirement calculators
- Official letter and employee document draft generators
- HR knowledge centre and basic HR policy drafting
- Public-service and grievance preparation guidance
- Career, education and exam preparation planners
- Family budgeting and savings tools
- General legal-information preparation checklists
- Fun, quizzes and future-technology learning
- Searchable service cards, quick-access dashboard and dark mode
- Date and duration calculator
- PWA manifest and service-worker support for eligible HTTPS hosting\n- Global Innovation Lab with a local idea-to-blueprint workflow
- SMART Future Research Hub with local idea capture and TXT export
- SMART MIND research roadmap for responsible brain–computer interface exploration
- SMART SPACE research roadmap for future lunar and Martian settlement
- SMART Research Brief Builder for recording user-provided source notes and open questions


## Innovation and future-research status

The Innovation Lab and Research Brief Builder are planning and record-keeping tools. They do not currently perform autonomous web research, verify source documents, prove novelty or generate validated engineering designs.

SMART MIND and SMART SPACE are research roadmaps, not implemented brain–computer interface, medical, spacecraft or space-habitat technologies. User-entered idea records are stored locally in the browser on that device unless the user exports them.

## AI connection and deployment

The AI chat interface expects a server endpoint at `/api/chat`. The endpoint is located at `functions/api/chat.js` and is designed for Cloudflare Pages Functions.

Live AI responses require:
1. Deploying the project with a compatible serverless backend.
2. Configuring an encrypted `OPENAI_API_KEY` environment secret in the hosting provider.
3. Checking API availability, model access, usage limits and billing.

Never put secret API keys in browser-side HTML or commit them to this repository. The presence of the frontend and endpoint source code does not mean that live AI is already connected.

## Deployment and PWA status

This repository contains website source code. A public deployment/live URL is not confirmed by the repository alone.

PWA installation and offline behaviour depend on HTTPS hosting, correct server configuration and browser support. Test these features on the deployed website before announcing them as available.

## Responsible-use notes

- Calculator outputs are estimates, not official payroll, pension, tax or service-book decisions.
- Employment rules vary by employer, department, state and country. Verify current official rules.
- Legal content is general information, not legal advice.
- Exam practice content is for learning and does not replace official notifications or syllabi.
- Do not enter passwords, bank credentials, identity numbers or other sensitive personal information into an unverified deployment.

## Local preview

Open `index.html` in a browser for a basic static preview. Features requiring server endpoints or service-worker/PWA support need an appropriate local or HTTPS web server.

## Roadmap

1. Test every calculator and document generator across mobile and desktop browsers.
2. Improve Punjabi, Hindi and English coverage and accessibility.
3. Add verified, source-linked knowledge for selected Indian employee and citizen services.
4. Deploy the static site and backend securely when hosting and API credentials are available.
5. Expand country-by-country only after local laws, official sources and translations can be maintained reliably.
