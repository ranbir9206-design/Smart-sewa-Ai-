# SMART SEVA AI

An India-first, multilingual AI support platform for employees, families, public-service users, and organisations, with a long-term goal of expanding internationally.

## Product vision

Make reliable everyday guidance easier to access through one simple platform. The product is intended to support:

- Government and private-sector employees
- HR and administrative teams
- Families planning education, careers, finances, and travel
- Members of the public looking for service information

## Planned service areas

### Employee services
- Salary, pay, allowances, and payroll calculators
- Leave rules and leave-balance guidance
- Pension and retirement planning information
- Drafting official letters and applications
- HR policies and employee self-service resources

### Family and personal development
- Children's education and career planning
- Skills development and career guidance
- Financial literacy and responsible income planning
- Life skills and travel planning

### Public and organisational services
- Public-service information and application guidance
- Department and company-specific information
- HR/admin dashboards and workflows (future phase)

## Languages and reach

- Initial languages: Punjabi, Hindi, and English
- Initial focus: India
- Future direction: country-specific services, local languages, and region-specific rules for international users

## Current project status

The Lovable project exists and is published. The current Lovable workspace reports that its latest agent task needs attention because the workspace is out of credits. This GitHub repository is being prepared as a documentation and version-control home; **the complete Lovable source code has not yet been synced here**.

## Important product principles

1. Keep the interface simple and mobile-friendly.
2. Clearly distinguish general information from official legal, tax, financial, or HR advice.
3. Show the applicable country, state, department, employer, and effective date wherever rules vary.
4. Do not invent government rules, benefits, deadlines, or eligibility.
5. Protect personal and employee data; never commit credentials, API keys, or private records.
6. Mark planned features as roadmap items until they are implemented and tested.

## Roadmap

1. Export and securely back up the existing Lovable source code.
2. Review the published website and test all current pages and calculators.
3. Build and validate the AI answer experience with reliable, source-based responses.
4. Expand employee self-service and HR tools.
5. Add family education, career, finance-literacy, and travel guidance.
6. Evaluate a mobile app after the web experience is stable.
7. Expand internationally in phases with country-specific content and compliance review.

## Project links

- Lovable editor: https://lovable.dev/projects/7f369c93-9710-4fa3-adb5-5ddb4ac5e499
- Published preview: https://id-preview--7f369c93-9710-4fa3-adb5-5ddb4ac5e499.lovable.app

## Disclaimer

SMART SEVA AI is a product under development. Planned capabilities are not claims that those services are already operational. Users should verify important employment, legal, financial, and government-service information with the relevant official authority.


## Current website foundation

The repository now includes a responsive Punjabi/English starter website with service discovery and a monthly savings calculator. It also includes:
- `manifest.json` for installable Progressive Web App (PWA) metadata.
- `sw.js` for caching the core website shell and supporting basic offline reopening after the first successful visit.
- Service-worker registration in `index.html`.

This is an early front-end foundation. It does not yet include a connected AI backend, user accounts, live government-data integrations, or production-grade security. Those must be added and tested before public service use.
