## Career Skill Gap Analysis

- Adds a local self-assessment for digital, communication, role-specific, problem-solving, and teamwork skills.
- Validates each score from 0–5, ranks the largest self-reported gaps, and suggests a 30-day practice sequence.
- This is a self-assessment aid, not a validated hiring test or job guarantee.

## AI Personal Tutor

- Adds a student-facing tutor form with study level, subject, teaching style (simple examples, step-by-step, guided quiz or exam notes) and a bounded question field.
- Sends the composed learning request to the existing `/api/chat` endpoint; the endpoint's configured language and safety behaviour apply.
- Requires a compatible deployed backend and configured AI provider secret for live responses. The static GitHub Pages site alone cannot execute the server function.
- AI explanations may be wrong; students should verify important facts, calculations and syllabus requirements against textbooks and official sources.

## Smart Revision & Mock Test Tools

- Adds a spaced-revision date suggester (initial study, +1, +7 and +30 days) and a mock-test score/accuracy calculator with configurable positive and negative marking.
- Runs locally in the browser; revision dates are suggestions, not reminders, and no exam authority or syllabus data is connected.

## Music & Film Revenue Mix Planner

- Adds a local-only project budget and revenue waterfall estimate for streaming, tickets/box office/live events, licensing/OTT/broadcast, sponsorship and other receipts.
- Estimates contingency, distributor/platform share, royalty/talent pool, net receipts, project profit/loss, ROI and break-even gross revenue.
- Uses a simplified assumed waterfall; actual contracts, taxes, advances, minimum guarantees and rights splits can materially change results. No streaming, ticketing, label or distributor account is connected.

## Share Market Intelligence Centre

- Adds a manual-input portfolio profit/loss calculator with quantity, buy price, user-entered current price and charges.
- Includes a company due-diligence checklist and market-learning path.
- No live prices, broker integration, trading, or personalized buy/sell recommendations are provided. Taxes and omitted fees can change actual returns.

## Business Cash Flow Planner

- A local-only 12-month forecast estimates cash receipts, operating expenses, loan instalments and closing cash balance using user-entered monthly growth assumptions.
- This is a simplified planning model, not accounting, tax, credit or investment advice. It does not connect to bank accounts or verify actual collections and liabilities.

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
- PWA manifest and conservative offline service-worker support for eligible HTTPS hosting (API routes are excluded from cache)
- Global Innovation Lab with a local idea-to-blueprint workflow
- SMART Future Research Hub with local idea capture and TXT export
- SMART MIND research roadmap for responsible brain–computer interface exploration
- SMART SPACE research roadmap for future lunar and Martian settlement
- SMART Research Brief Builder for recording user-provided source notes and open questions
- Trusted HR Knowledge Engine with curated official-source search
- AI HR Policy Expert interface connected to the source-grounded `/api/research` endpoint
- Universal HR Case Brief builder and employee-benefit estimate tools
- Rule and circular comparison endpoint for user-supplied excerpts


## Innovation and future-research status

The Innovation Lab and Research Brief Builder are planning and record-keeping tools. They do not currently perform autonomous web research, verify source documents, prove novelty or generate validated engineering designs.

SMART MIND and SMART SPACE are research roadmaps, not implemented brain–computer interface, medical, spacecraft or space-habitat technologies. User-entered idea records are stored locally in the browser on that device unless the user exports them.

## AI connection and deployment

A non-sensitive backend status endpoint is available at `/api/status` when deployed with Cloudflare Pages Functions. It reports required-secret presence without returning secret values and does not test provider connectivity.

The AI chat interface expects a server endpoint at `/api/chat`. The endpoint is located at `functions/api/chat.js` and is designed for Cloudflare Pages Functions. The research endpoint at `/api/research` supports general research and a `trusted_hr` mode that filters results against a configured HR-domain allowlist and rechecks result hostnames server-side. HR source filtering is not proof that a page is current or applicable to a particular employee.

Live AI responses require:
1. Deploying the project with a compatible serverless backend.
2. Configuring an encrypted `OPENAI_API_KEY` environment secret in the hosting provider.
3. Checking API availability, model access, usage limits and billing.
4. For source-grounded research, also configuring an encrypted `TAVILY_API_KEY` secret.

Never put secret API keys in browser-side HTML or commit them to this repository. The presence of the frontend and endpoint source code does not mean that live AI is already connected.

## Deployment and PWA status

This repository contains website source code. The repository includes a GitHub Pages workflow in `.github/workflows/pages.yml`. A workflow run must complete successfully before treating the site as deployed; this README alone does not confirm a public live URL. Automatic deployment is handled by `pages.yml`; the legacy Jekyll workflow is manual-only to avoid competing automatic deployments.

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


## Secure accounts and cloud memory roadmap

See [Secure Account & Cloud Sync Blueprint](SECURE_ACCOUNT_CLOUD_SYNC_BLUEPRINT.md) for the proposed managed-auth architecture, PostgreSQL ownership policies, API contract, privacy requirements and launch verification gates. This is a design document, not a live account system.

## Browser and release verification

Use [Release Smoke-Test Checklist](RELEASE_SMOKE_TEST_CHECKLIST.md) to verify mobile/desktop navigation, calculators, local memory, PWA/offline behaviour and configured backend endpoints. These are manual checks and are not marked complete until actually tested.

## Consolidated release documentation

See [SMART SEVA AI Consolidated Release](SMART_SEVA_AI_CONSOLIDATED_RELEASE.md) for the current module inventory, research request contract, server-side configuration requirements, limitations and release verification rules.

## Trusted HR Knowledge Engine

The HR research interface is available in the website source under `#trusted-hr-knowledge-engine`. It sends employer/cadre context, jurisdiction, optional as-of date and the user's question to `/api/research`. In `trusted_hr` mode, the backend applies both provider-side domain filtering and independent HTTPS hostname allowlist validation. Results include source links and an explicit human-review warning. It does not replace checking the complete original order, amendments, service regulations or employer-specific adoption.

## Recent quality and offline-cache safeguards

- Automated integrity checks now reject duplicate HTML element IDs and verify keyboard skip navigation to the main content.
- Career skill selection, exam-test category and interview category use distinct element IDs to avoid reading the wrong form control.
- The service worker uses a versioned cache, excludes API routes and cross-origin requests, and only caches known static assets. Offline behaviour still requires testing in supported browsers on the deployed HTTPS site.


## Farm & Crop Profit Planner

- The local-only planner estimates crop gross revenue, user-entered costs, net gain/loss and break-even selling price from acreage, yield and price inputs.
- It does not fetch live mandi prices, predict yield, or verify government MSP/procurement rules. Validate assumptions with current local records before making decisions.

## Language preference

The interface offers Punjabi, Hindi and English selection. The chosen language is saved locally in the current browser. Punjabi and English strings are available for the main translated interface; where a Hindi translation is not yet supplied, the interface falls back to Punjabi rather than silently switching that text to English. Language coverage remains a continuing improvement task.


### Company Performance, Risk & Growth Analysis

- Local calculator compares previous/current revenue and profit, computes revenue change and profit margins, and provides a five-area self-assessed business risk score.
- Includes a simple monthly compound-growth projection toward a user-entered revenue target and records the growth budget.
- Uses only figures entered in the browser; it has no live company-data, credit-rating, accounting, ERP, or market-data integration. Results are estimates, not audit, legal, credit, or investment advice.


## Financial Health & Competitor Comparison

- Compares two user-entered company profiles using revenue, net profit, profit margin, debt, cash, and current ratio.
- Validates numeric inputs, safely escapes company names in the report, and provides a side-by-side table with simple comparative indicators.
- This is not a credit rating, audit, valuation, or investment recommendation. Use comparable reporting periods and audited statements; sector context and cash-flow quality matter.


## Global Business & Industry Research Centre

- Compares two user-entered country/industry market profiles using market size, expected growth, competition, regulatory complexity, infrastructure readiness, and market/trade access.
- Produces a transparent heuristic opportunity score and flags when the selected industries differ. It does not fetch live company or country statistics and is not a validated forecast.
- Includes official research links for World Bank Open Data, UNIDO industrial statistics, UN Comtrade, WTO trade statistics, and IMF data. Users must verify current data, tariffs, tax, licensing, sanctions, currency, and local legal requirements independently.


## Global Company Database & Business Opportunity Finder

- Adds a structured company research profile for country, sector, official source URL, revenue, net profit/loss, debt, employee count, and research notes.
- Adds a five-factor opportunity scorecard covering customer demand, market growth, competitive opportunity, regulatory ease, and execution readiness, plus a startup capital-gap estimate.
- Links to official company research portals including India's MCA, BSE/NSE, US SEC EDGAR, UK Companies House, and Canada's SEDAR+.
- All profile values and ratings are user-entered. This is not a live global company database, automated registry lookup, audited analysis, credit rating, valuation, or investment recommendation. Verify filings and source dates independently.


## Global Startup, Investment & Partnership Centre

- Startup launch planner captures market, problem, customer, stage, budget, and runway, then produces a practical validation checklist.
- Investor-readiness self-assessment covers customer traction, product, team, financial records, and legal/IP/governance preparation.
- Partnership due-diligence checklist covers identity, ownership, financial claims, references, litigation/sanctions, IP/data rights, and contract/exit terms.
- Links to official startup, finance, securities, IP, and entrepreneurship resources. No investor matching, funding guarantee, partner verification, or live investment database is provided; all scores are self-assessments and require independent evidence.


## Global Export–Import & International Trade Centre

- Export landed-cost calculator estimates goods value, packaging, freight, insurance, simplified duty/tax, other charges, per-unit cost, and a target-margin selling price using user-entered figures.
- Export readiness checklist covers business registration, exporter requirements, HS classification, destination standards, sanctions/end-use screening, buyer verification, contract, Incoterms, documents, customs and shipment.
- Trade-market comparison uses self-entered demand, access, and regulatory-risk ratings; it does not fetch live trade statistics.
- Links to DGFT, ICEGATE, Indian Trade Portal, WTO, UN Comtrade, ITA, and WCO. Actual tariff, HS code, origin, licensing, tax, sanctions, and customs requirements must be verified with current official authorities before any shipment.


## Global Supply Chain, Logistics & Warehouse Centre

- Inventory planner estimates reorder point, days of stock cover, and replenishment quantity from manual demand, lead-time, stock, and safety-stock inputs.
- Logistics estimator totals freight, fuel surcharge, handling, insurance, customs/clearance, and other charges, including cost per unit.
- Supplier scorecard summarizes user-entered ratings for quality, delivery, price, service, and compliance.
- Manual shipment tracker formats a user-entered reference, carrier, status, ETA, and notes. It does not connect to live carrier tracking, GPS, ERP, WMS, or supplier verification.
- Includes official customs, trade facilitation, and product identification resources. All estimates and self-assessments require independent verification.


## Global Manufacturing & Industrial Automation Centre

- Factory planner estimates net machine hours, theoretical capacity, planned load, target attainment, quality yield, a simplified capacity-times-quality indicator, total entered production cost, and cost per good unit.
- Validates non-negative inputs, downtime against available hours, and good units against actual output. User-entered estimates only; no PLC/IoT/SCADA/MES/ERP connection, predictive maintenance, live machine telemetry, or certified engineering audit.
- Links to BIS, DPIIT, UNIDO, and ISO standards resources. Verify current product standards, machine safety, electrical, labour, and environmental obligations with qualified professionals and official authorities.


## Global Environment, Climate Change & Sustainability Centre

- Estimate monthly and annual electricity/fuel emissions using user-entered emission factors; track water consumption, waste diversion, remaining waste, annual savings and simple green-project payback.
- Validates numeric ranges and ensures recycled/diverted waste does not exceed generated waste. All results are screening estimates, not verified GHG inventories, pollution compliance reports, carbon credits or regulatory filings.
- Official resources include MoEFCC, CPCB, IPCC, UNEP and GHG Protocol. Confirm current emission factors, reporting boundaries, local permits, waste rules and environmental obligations with competent authorities.
- No live pollution sensor, weather/climate feed, utility data, emissions registry, carbon-credit marketplace or compliance filing integration is connected.


## Global Water Management & Smart Agriculture Centre

- Estimate seasonal crop irrigation requirement from user-entered crop water demand, effective rainfall, farm area and application efficiency; compare gross water requirement with available water.
- Estimate entered water, pumping and crop-input costs, crop revenue and an indicative margin using manually supplied yield and sale price.
- Validates numeric ranges and positive farm area/efficiency. Uses 1 mm over 1 acre = approximately 4.0469 m³.
- Official resources: Central Ground Water Board, India-WRIS, IMD, Punjab Agriculture Department and ICAR. Verify crop-specific coefficients, local weather, soil conditions, water quality and groundwater rules with competent authorities.
- No live weather, rainfall, soil moisture, groundwater level, mandi prices, satellite data, irrigation controller or farm sensor integration is connected.


## Global Healthcare & Hospital Management Centre

- Estimate daily appointment capacity from rooms, operating hours and appointment duration; compare against expected daily demand.
- Calculate staffed-bed occupancy and a user-defined staffing planning estimate; calculate stock cover, a simple reorder point and estimated replenishment cost for non-patient-specific supplies.
- Validates numeric ranges and prevents occupied beds exceeding staffed beds. Escapes user-entered facility and supply names in rendered output.
- This is an administrative planning aid only, not diagnosis, triage, treatment, prescribing, clinical staffing guidance, medicine safety advice or emergency decision support. Never enter patient names or identifiable health records.
- Official resource links include MoHFW, National Health Authority, NABH, WHO and CDSCO. No patient record system, hospital information system, e-prescription, pharmacy database, live bed feed, appointment booking or clinical device integration is connected.


## Shared AI companion across modules

- Functional modules receive a contextual AI panel that sends the module identifier, a short excerpt of visible module context and the user's question to the central `POST /api/chat` endpoint.
- Central AI domain guidance now includes healthcare administration and environment/sustainability topics, with privacy, clinical-safety and emissions-estimate caveats.
- The panels do not independently connect to live sensors, hospital systems, market feeds or external databases. AI answers depend on a configured backend and should not be treated as verified records or professional determinations.
- Deployment requirement: host the project with Cloudflare Pages Functions and configure `OPENAI_API_KEY` as a server-side secret. GitHub Pages alone cannot run `/api/chat`; never place API keys in browser code or commit them.
- “Keep updating with AI” is an ongoing product direction, not an automatic background update guarantee. New modules can use the same shared AI companion; ongoing improvements require reviewed code changes, tests and successful deployment.


## Global University & Higher Education Management Centre

- Admission screening compares user-entered qualifying marks and minimum marks, and checks a manually selected prerequisite status. It is not an admission decision or a complete eligibility assessment.
- Fee and scholarship planner estimates annual net fees and a simple multi-year total assuming entered amounts remain unchanged.
- Attendance calculator reports attendance percentage and an illustrative number of additional attended classes needed to reach the entered target. Credit progress and self-rated placement skill areas are also shown.
- Validates ranges, attended classes against classes held, completed credits against programme credits and scholarship aid against entered annual fees.
- Official resources: UGC, Ministry of Education, AICTE, NAAC, NIRF and National Scholarship Portal. Verify current admission criteria, fee schedules, accreditation, scholarship conditions and academic regulations with the institution and relevant authority.
- The shared contextual AI companion is automatically attached to this module when the frontend script runs. AI service requires the separately configured central `/api/chat` backend; it does not provide official admission decisions or placement guarantees.


## Global School & Digital Learning Management Centre

- Classroom capacity planning compares learner enrolment with available rooms and a user-defined planning capacity.
- Attendance planner reports percentage and an illustrative number of consecutive attended school days needed to reach a user-entered target.
- Fee planner estimates term and annual fees after entered scholarship/concession and payments.
- Exam progress compares the current entered score with a previous percentage; homework tracker reports completion.
- Validates numeric ranges, attended days against days held, completed homework against assigned tasks and marks against maximum marks.
- The shared contextual AI companion is attached automatically by the common module-AI installer. Actual AI replies require the central `/api/chat` backend and server-side `OPENAI_API_KEY`.
- Official resources: Ministry of Education, CBSE, NCERT, Samagra Shiksha and UNESCO. This tool is not an official student information system, report card, board result, fee demand notice or statutory class-size determination.
- No live student database, parent portal, LMS, video classroom, school ERP, payment gateway or board result integration is connected. Avoid entering identifiable student data.


## Global Online Learning, E-Library & Research Centre

- Online learning planner tracks course duration, planned weekly study hours, lesson completion and progress percentage.
- E-library tracker records reading progress by pages or learning units.
- Research planner records a topic, current stage and source-collection target, with reminders to verify authorship, dates, credibility and citations.
- Links to SWAYAM, e-PG Pathshala, National Digital Library of India, DOAB, DOAJ, Google Scholar and UNESCO open educational resources.
- Calculations use only values entered in the browser. No LMS, library account, paid journal database, plagiarism checker, course certificate, journal peer-review or research originality verification is connected. Check provider fees, licences, copyright and source credibility independently.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Skill Development, Professional Training & Certification Centre

- Provides a five-area self-rating for technical/job, digital, communication, problem-solving and teamwork skills; highlights up to three lowest-rated areas as practice priorities.
- Tracks a target career, experience, course/provider, planned and completed training hours, weekly study time, certification status and target date.
- Compares entered course fees with a user-entered training budget and estimates remaining learning weeks from planned weekly hours.
- Official resources include Skill India Digital Hub, NSDC, National Career Service, SWAYAM, NTA and ILO skills resources.
- Self-assessment and budget estimates only; no certificate accreditation verification, exam booking, licence validation, provider connection, job placement or certificate-registry integration.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Jobs, Recruitment & Employment Management Centre

- Vacancy planning and an aggregate recruitment funnel for applications, shortlists, interviews, offers and hires, with conversion rates and vacancy-fill progress.
- Recruitment budget versus actual spend, remaining budget and indicative cost per hire.
- Job-related candidate skill-fit self-assessment and a structured interview scorecard using user-entered 0–5 ratings.
- Links to India's National Career Service, EPFO, ESIC, Ministry of Labour & Employment and ILO employment resources.
- Manual planning only: no live job listings, ATS, candidate database, background checks, payroll, government recruitment integration or legal eligibility determination.
- Do not enter candidate names, contact details, identity numbers, CVs or sensitive personal data. Ratings are not automated hiring decisions; use consistent job-related criteria, human review, and applicable privacy and equal-opportunity requirements.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


### Global Jobs, Recruitment & Employment Management Centre — Advanced Toolkit

Enhanced the existing recruitment centre (no duplicate centre) with:
- Weekly job-seeker application target, response, interview and follow-up activity review.
- Aggregate recruitment channel conversion and placement follow-up summary.
- New-employee / placement onboarding readiness checklist covering role clarity, written terms, policy explanation, access, induction, mentorship and secure document handling.
- Existing vacancy funnel, budget, role-skill self-assessment and structured interview scorecard remain available.

All tools use manually entered aggregate or non-sensitive planning data. They do not provide live job vacancies, verify employers, submit applications, store CVs, contact recruiters, place candidates, run background checks, determine employment eligibility or make automated hiring decisions. Verify vacancies through official employer channels, protect candidate data, apply consistent job-related criteria and follow current labour, accessibility, privacy and equal-opportunity requirements. No live ATS, NCS, employer HR, payroll or recruitment platform integration is connected.

## Global Government Services & Public Administration Centre

- Aggregate department/service request dashboard: received, resolved, pending and overdue counts, with resolution and overdue rates.
- SLA target versus average resolution time, plus a workflow-stage reconciliation check for new, verification, approval and completed cases.
- Staff allocation count and approved-budget versus actual-expenditure tracker.
- Official navigation links to India.gov.in, CPGRAMS, National Government Services Portal, Punjab Government, RTI Online and DARPG.
- Manual aggregate planning only: does not file grievances, connect to government case systems, decide statutory deadlines, approve budgets or determine service eligibility.
- Never enter citizen names, addresses, phone numbers, Aadhaar, case documents or other personal/sensitive information. Verify actual deadlines and procedures with the relevant department.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Banking, Insurance & Financial Services Centre

- Loan EMI, total repayment and simplified interest estimator.
- Bank deposit maturity and interest estimator with yearly, half-yearly, quarterly and monthly compounding assumptions.
- Household income/expense and premium affordability illustration, plus a basic income-years-and-debt life-cover gap model.
- Official RBI, DICGC, IRDAI, policyholder and NPCI resource links.
- Estimates only: excludes many product-specific charges, taxes, changing rates, exclusions, underwriting and policy conditions; does not provide regulated financial advice or select products.
- Never enter account/card numbers, PINs, passwords, OTPs, Aadhaar or policyholder personal data. Verify rates, deposit protection and policy wording with regulated institutions.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Legal Services, Law & Justice Management Centre

- Jurisdiction and forum-aware legal matter organiser with stage, important-date and user-entered deadline reminders.
- Milestone completion, document preparation checklist, evidence/chronology counts and adviser/rule verification flags.
- Manual legal budget versus actual spend tracking.
- Official India legal research links: India Code, eCourts, Supreme Court of India, Punjab & Haryana High Court, NALSA, Department of Legal Affairs and e-Gazette.
- Organiser only: no legal advice, automated limitation calculation, court filing, live case-status integration or lawyer-client document storage.
- Do not enter names, addresses, phone numbers, case numbers, Aadhaar, confidential facts or privileged documents. Verify current law and deadlines with official sources and a qualified lawyer/legal-aid service.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Agriculture, Dairy, Livestock & Food Processing Centre

- Crop area, yield, selling price, input costs and indicative crop margin calculator.
- Dairy herd milk-volume, milk revenue, feed-cost and other-expense planner.
- Food-processing batch raw-material quantity, usable yield, finished output, sales and cost estimator.
- Official resources for Agriculture & Farmers Welfare, AGMARKNET, ICAR, Animal Husbandry & Dairying, NDDB, FSSAI, MoFPI and Punjab Agricultural University.
- Manual estimates only: no live mandi prices, weather, soil, animal-health, sensor, veterinary or food-supply integrations.
- Results exclude many taxes, finance, depreciation, spoilage and seasonal factors. Seek qualified agronomy/veterinary advice and verify FSSAI licensing, hygiene, labelling and local requirements before operating a food business.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Real Estate, Construction, Infrastructure & Property Management Centre
- Construction progress and cost-forecast tool compares planned duration, elapsed days, physical completion, approved budget and actual spend; extrapolates indicative final duration/cost at the current average pace.
- Forecast is a simple scenario only and does not replace a project schedule, quantity survey, certified progress report, contractor valuation or professional cost control.


- Construction budget estimate using area, entered per-square-foot rate, land/site cost, professional costs and contingency.
- Basic entered-quantity material cost estimator for cement, steel, bricks/blocks and other materials.
- Rental property annual gross/net rent and indicative gross/net yield calculator with vacancy allowance.
- Property maintenance planning, budget and actual-spend tracker.
- Official navigation to BIS, MoHUA, RERA resources, PMAY Urban, CPWD and NAREDCO.
- Manual estimates only: no live material prices, property listings, GIS/land registry, contractor, project management or valuation integration.
- Not a structural design, bill of quantities, safety certificate, property valuation, title check, legal/tax opinion or approval. Consult qualified professionals and verify local building codes, permits, ownership and RERA obligations.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Transport, Vehicles, Aviation & Smart Mobility Centre

- Fleet and trip cost estimator using entered vehicle count, distance, fuel efficiency, fuel price, tolls and driver/other costs.
- EV charging energy, electricity cost and idealized per-session charging-time estimator.
- Vehicle service interval and next-service odometer planner.
- Aviation passenger seat capacity, load-factor and flight-hour/cost estimates for commercial planning only.
- Official navigation to MoRTH, Parivahan, NHAI, Ministry of Heavy Industries, DGCA, AAI and ICAO.
- Manual estimates only: no live GPS, traffic, fuel/toll prices, vehicle registry, charging-network, airline schedule, flight tracking or fleet-maintenance integration.
- Aviation calculations are not flight planning, airworthiness, crew duty, dispatch or operational safety advice. Follow applicable laws and qualified professional guidance.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Tourism, Travel, Hotels & Hospitality Management Centre

- Trip budget estimator for travellers, duration, daily food/activity spend, transport, accommodation and contingency.
- Hotel room-night occupancy, room revenue, other revenue and indicative operating surplus/deficit calculator.
- Tour package revenue, fixed/variable cost, marketing cost and indicative profit/loss planner.
- Hospitality service staffing estimate using a user-defined guests-per-staff planning assumption.
- Official navigation to India Tourism, Incredible India, MEA, IATA, UN Tourism and NCHM.
- Manual estimates only: no live hotel/flight inventory, booking, fares, weather, visa status, border rules or destination-safety integration.
- Verify current entry requirements, travel advisories, insurance, accessibility, cancellation terms and local regulations with official sources/providers. Staffing assumptions are not legal or safety standards.
- The shared contextual AI companion is attached by the common module installer; actual AI replies require the configured central `/api/chat` backend and server-side `OPENAI_API_KEY`.


## Global Retail, E-Commerce, Shopping & Consumer Services Centre

- Inventory and reorder planner estimates reorder point, suggested replenishment quantity and stock cover from user-entered sales, lead-time, safety-stock and inventory figures.
- Product pricing estimator calculates a suggested selling price against entered product/fulfilment costs, marketplace fees and target margin.
- Order fulfilment estimator summarizes shipping and handling cost and a simple expected-return exposure estimate.
- Customer-service assistant drafts responses for delivery delays, damaged products, refund/return requests and general enquiries.
- Contextual Retail AI Companion sends the user's question to the shared `/api/chat` endpoint and follows the selected app language.
- No live marketplace, payment gateway, courier, POS, ERP, inventory database, customer account or order system is connected. AI responses require the deployed backend and configured provider secret.
- Estimates are planning aids only. Verify current GST, consumer-protection, product-safety, privacy, marketplace, packaging and e-commerce requirements with official sources. Do not enter customer personal or payment data.


## Global Food, Restaurants, Catering & Food Supply Centre

- Restaurant daily and period gross-sales estimate with entered operating costs and indicative surplus/deficit.
- Menu-item ingredient and packaging cost, target food-cost ratio, suggested menu price and contribution estimate.
- Food inventory reconciliation for opening stock, receipts, usage, waste, estimated closing balance and waste value.
- Supply-chain planning for ingredient reorder point using daily use, supplier lead time and safety-stock days; staffing capacity estimate from expected orders.
- Contextual AI companion is attached by the shared module installer and uses the central `/api/chat` endpoint when the backend and server-side `OPENAI_API_KEY` are configured.
- Official navigation to FSSAI, MoFPI, AGMARKNET, APEDA, NIFTEM and National Centre for Cold-chain Development.
- Manual estimates only: no live POS, restaurant booking, food-delivery marketplace, payment gateway, supplier, cold-chain sensor, traceability, stock database or live market-price integration.
- Verify current FSSAI licensing, hygiene, allergen, labelling, weights-and-measures, labour, fire and local permission requirements with official authorities. Do not enter customer personal/payment data or confidential supplier information.


## Global Manufacturing & Industrial Management Centre

- Adds a production capacity and target-coverage planner, unit-cost/contribution/break-even estimator, Overall Equipment Effectiveness (OEE) calculator, and maintenance-interval/spare-parts planning aid.
- Calculations run locally from user-entered assumptions; no ERP, PLC, SCADA, machine telemetry, robotics, supplier, predictive-maintenance or live factory integration is connected.
- Safety-critical work must follow OEM instructions, competent engineering review, site risk assessments and applicable occupational, environmental and machine-safety requirements. The tools do not replace industrial controls or safety procedures.


## Global Logistics, Warehousing, Transportation & Supply Chain AI Centre

- Adds manual freight quote estimation, fleet fuel-efficiency and operating-cost indicators, warehouse stock-cover/reorder planning, and delivery SLA/returns performance calculations.
- Tools run locally using user-entered figures. No live GPS/maps, carrier booking, customs, ERP, WMS, telematics, proof-of-delivery or marketplace integration is connected.
- Estimates are not binding freight tariffs or delivery guarantees. Users must verify actual contracts, chargeable weight, permits, safety requirements, customs rules, insurance and applicable regulations.


## Global Healthcare, Hospitals & Medical Administration AI Centre

- Adds aggregate bed-occupancy and patient-flow estimates, clinic appointment-capacity planning, a configurable non-clinical staff workload estimator, and medical-supply reorder planning.
- Uses manually entered, non-identifying operational figures only. No patient records, EMR/HIS, laboratory, pharmacy, medical-device, live bed-board or procurement integration is connected.
- Not a clinical decision-support tool: it does not diagnose, triage, prescribe or recommend treatment. Staffing ratios are assumptions, not clinical standards; qualified healthcare leadership and applicable privacy, licensing, infection-control, biomedical-waste and safety rules govern real operations.


## Global Teaching, Assessment & Academic Quality Centre

- Adds lesson-timeline planning, weighted assessment score calculation, assessment blueprint mark allocation, and learning-outcome/activity coverage review.
- Complements the existing school, university, online-learning and skills-development centres; uses manually entered planning data and does not create official grades, validated exam papers or accreditation evidence.
- Use anonymised/sample information only. Follow institutional grading rules, curriculum requirements, accessibility standards and qualified academic review.


## Global Banking, Finance, Insurance & Accounting AI Centre

- Adds an illustrative loan EMI estimator, business cash-flow projection, budget-versus-actual variance calculator and high-level insurance coverage-gap estimator.
- Calculations use manually entered figures only. No bank, payment, credit-bureau, insurer, accounting, tax-authority or investment-platform integration is connected.
- Not financial, investment, credit, tax, insurance-underwriting or legal advice. Users should verify lender terms, policy wording, accounting treatment and local regulatory requirements with qualified providers. Never enter passwords, PINs, card details, account numbers or one-time passcodes.


## Global Legal Services, Law, Compliance & Documentation AI Centre

- Adds a first-draft formal notice/letter builder, a general compliance action checklist, a user-entered calendar-period planner and a contract/document review checklist.
- Outputs are administrative aids only. They do not determine applicable law, establish legal rights, constitute legal advice, validate contracts, calculate statutory limitation periods or guarantee valid service.
- Verify current legislation, amendments, regulator guidance, local filing/service requirements and deadlines with official authorities and qualified local counsel. Avoid entering confidential, privileged or sensitive personal information.


## Global Agriculture, Farming, Dairy & AgriTech AI Centre

- Adds a crop yield/revenue/cost estimator, irrigation water-volume calculator, dairy daily milk/feed-cost planner and farm machinery hourly ownership-cost estimator.
- Tools use user-entered assumptions and provide indicative arithmetic only. They do not provide agronomic or veterinary prescriptions, guaranteed returns, live mandi prices, weather forecasts, soil diagnostics or equipment telemetry.
- Validate crop plans with local KVKs/agricultural universities, soil testing and official advisories. Dairy health and feed decisions should be reviewed by qualified veterinary professionals. No farm, land, animal or financial personal data should be entered if confidential.

## Global Energy, Electricity & Renewable Power Centre

- Existing renewable-energy estimator models indicative generation, demand coverage, grid shortfall, battery output and simple payback from user-entered assumptions.
- Adds a flat-rate electricity bill estimate with entered fixed charges, other fees and solar/export credits; actual utility slab tariffs and billing rules are not encoded.
- Adds solar PV capacity, panel-count and approximate site-area planning using entered daily demand, peak-sun-hours and performance ratio.
- Adds battery nominal-capacity and module-count estimation using critical load, backup duration, depth of discharge and system efficiency.
- Manual estimates only: no utility meter, DISCOM billing, live solar irradiance/weather, grid approval, subsidy, net-metering or battery telemetry integration. Obtain qualified electrical/structural review and verify current local utility rules before installation.

## Global Telecom, Internet, Mobile Networks & Digital Communication AI Centre

- Data usage estimator models video and other monthly consumption against an entered data allowance.
- Network capacity planner estimates aggregate bandwidth and approximate concurrent-user capacity from user-entered bandwidth and utilisation assumptions.
- Service availability calculator compares reported downtime with an entered SLA availability target; it does not determine contractual compensation rights.
- Telecom site energy estimator calculates indicative electricity and generator fuel costs from entered load, hours and rates.
- Manual estimates only: no live operator billing, SIM/subscriber records, network monitoring, coverage maps, speed tests, tower telemetry or SLA verification. Never enter OTPs, passwords or private subscriber data.
- Railway and public transit capacity planner estimates daily seat capacity, passenger load factor, demand gap, passenger-kilometres and indicative gross fare revenue from user-entered assumptions. It is not a timetable, train-path, rolling-stock safety or operational planning system.

## Global Emergency, Disaster Preparedness & Community Resilience AI Centre

- Emergency supply planner estimates water and meal requirements from user-entered population, days and per-person assumptions.
- Shelter capacity planner compares stated capacity, demand and accessible places; local authorities must validate safe occupancy and accessibility.
- Incident action register creates a local on-screen record with category, responsible team and review date; it does not transmit or store an alert.
- Recovery priority indicator helps structure administrative discussion using affected population, life-safety impact, urgency, service dependency and resource availability. It is not an official risk score.
- Civilian preparedness only. No live dispatch, emergency alerts, rescue routing, surveillance, defence operations or agency integrations. In India, call 112 for immediate emergency assistance and follow official authorities.

### Environment & Sustainability Centre – additional planners
- Rainwater harvesting planner estimates annual catchment potential and compares it with entered storage and non-potable demand assumptions.
- Waste circularity planner checks entered organic/recyclable/residual streams, current recovery and target diversion gap.
- Renewable energy savings scenario estimates simple bill offset, net annual savings and simple payback from user-entered assumptions. It is not an engineering design or investment recommendation.
- All are indicative calculators, not verified environmental inventories, potable-water assessments, legal waste classification, carbon-credit validation or live sensor/utility integrations.

## Science, Research, Innovation & Space Technology Toolkit

Added to the existing Global Innovation Lab:
- Experimental design draft calculator estimates replicate counts and a simple cost envelope; it does not calculate statistical power, determine sample size or replace ethics/safety review.
- R&D budget planner estimates team labour, equipment, testing and contingency from user-entered figures.
- Technology Readiness Level review note records a user-selected TRL, evidence reference and reviewer; it does not certify readiness.
- Educational space payload mass and energy budget calculator performs simplified arithmetic only. It is not launch, orbital, thermal, radiation, flight or mission-safety engineering.
- No live telescope, satellite, lab, patent, grant or research database integrations are connected by these tools.

## Music, Film & Creative Industries Centre — Advanced Toolkit

Enhanced the existing centre with:
- Production schedule and crew/equipment/post-production cost estimate, including a configurable buffer.
- Release campaign milestone planner with suggested budget allocation and dates.
- Ticket / stream unit break-even scenario using user-entered revenue per unit and rights-holder share.

All figures are user-entered planning estimates. No streaming-platform payout, audience analytics, ticketing, label, OTT, distributor or rights-management API is connected. Actual contracts, tax, permits, insurance, rights and distribution terms need independent verification.

## Global Sports, Fitness, Stadium & Sports Management AI Centre

Added four manual planning tools:
- Tournament match-count and venue-day estimator for round-robin, double round-robin and single-elimination formats.
- Sports academy monthly fee income, coach/facility cost and break-even enrolment estimate.
- Stadium event attendance and ticket/sponsorship revenue scenario. It does not determine safe occupancy or replace venue approvals.
- Athlete training session log using minutes × self-reported RPE as a simple workload metric, not a medical assessment or training prescription.

No live sports scores, official fixtures, ticketing, wearable, stadium sensor or governing-body integrations are connected.

## Global Fashion, Textile, Beauty & Lifestyle AI Centre

Added four manual planning tools:
- Garment order fabric requirement and fabric-cost estimate with wastage allowance.
- Fashion inventory stock-cover and reorder quantity estimator.
- Salon monthly revenue, consumables, operating cost and break-even client estimate.
- Fashion product unit pricing calculator for a user-entered target gross margin.

These are planning estimates only. No live supplier, marketplace, inventory, salon booking or product compliance integration is connected. Verify textile specifications, cosmetic/skin safety, labelling, labour and licensing requirements with qualified professionals and authorities.

## Global Automotive, EV & Vehicle Services Toolkit

Enhanced the existing transport and mobility centre (no duplicate centre) with:
- Automotive workshop monthly revenue, contribution, operating surplus/deficit and break-even job estimate.
- Spare-parts reorder point and suggested replenishment quantity from entered usage, supplier lead time, safety stock and target cover.
- EV versus internal-combustion fleet monthly energy/fuel and maintenance-cost scenario.
- Existing fleet/trip, EV charging, vehicle service interval, aviation capacity and rail/public-transit planners remain in the same centre.

All tools are manual planning estimates. No live vehicle diagnostics, OEM service bulletins, parts catalogue, dealership/workshop management, charging network, fuel price, vehicle registry, telematics or fleet platform integration is connected. Verify OEM maintenance schedules, part compatibility, warranty, workshop licensing, environmental and road-safety requirements with qualified providers. EV/ICE comparison excludes vehicle purchase, financing, charging infrastructure, battery replacement, taxes, resale and downtime; it is not a vehicle purchase recommendation.

## Global Mining, Minerals, Metals & Natural Resources AI Centre

Added a dedicated centre alongside the existing transport, manufacturing and environment modules:
- Mineral production scenario estimates contained and recovered tonnes, gross product value and entered processing/other costs from ore tonnage, grade and recovery assumptions.
- Stockpile planner reconciles opening stock, receipts, dispatch and target closing inventory.
- Site utility planner estimates monthly electricity and water consumption/cost from user-entered rates.
- Rehabilitation budget planner estimates a basic area-rate budget plus contingency.
- Official navigation to the Ministry of Mines, Indian Bureau of Mines, DGMS, MoEFCC and BIS.

These are manual administrative estimates only. No live mine telemetry, geological model, assay/lab, commodity price, mineral auction, royalty, permit, environmental monitoring or dispatch integration is connected. Do not use them for mine design, blasting, ground control, ventilation, slope stability, tailings, water discharge, worker exposure or emergency decisions. Verify mineral rights, leases, permits, royalties, labour and environmental obligations with competent professionals and authorities.

## Global Chemicals, Pharmaceuticals & Biotechnology AI Centre

Added four non-clinical administrative planning tools:
- Inventory visibility and reorder trigger estimate with optional earliest-expiry date entry and FEFO reminder; it does not establish shelf life, product quality or release status.
- Quality record / CAPA administrative tracker with entered closure and overdue counts; not a formal QA decision or CAPA approval.
- Laboratory and facility booked-hours utilization scenario; not method validation, instrument suitability or safe operating limits.
- Regulatory submission / project milestone and budget progress tracker; it does not predict regulatory approval.

No live ERP, LIMS, QMS, MES, pharmacovigilance, clinical-trial, regulator, laboratory instrument, supplier or validated batch-record integration is connected. Do not enter patient-identifiable or protected research information. These tools do not provide diagnosis, prescribing, formulation or synthesis instructions, chemical hazard assessments, GMP/GxP validation, batch release or regulatory approval. Follow current laws and qualified QA/QC, EHS and regulatory review.

## Insurance Risk Management & Actuarial Scenario Tools

The existing Global Banking, Finance, Insurance & Accounting Centre now includes:
- Aggregate claims frequency and severity scenario calculator.
- Simplified loss ratio, expense ratio and combined ratio calculator.
- Mechanical opening-to-closing claims reserve scenario.

These are illustrative arithmetic tools, not actuarial opinions, pricing or underwriting recommendations, solvency calculations, statutory reserve valuations or regulatory submissions. They do not use validated claims triangles, policy-level data, discounting, inflation, reinsurance, exposure mix or jurisdiction-specific actuarial assumptions. Use aggregated non-identifiable data and obtain qualified actuarial review. No live insurer, claims, policy administration, reinsurance or regulator integration is connected.

## Cybersecurity, Data Privacy & Digital Risk Centre Enhancement

Enhanced the existing Smart Cyber Safety Centre with four defensive administrative tools:
- Cyber incident response and recovery checklist builder (local display only).
- Data privacy and retention control self-review.
- Digital asset, patch, MFA and backup coverage planner.
- Third-party / vendor security control review.

The tools are manual self-assessment aids, not network scanners, penetration tests, forensic analysis, legal compliance determinations or breach-notification deadline calculators. No live endpoint, SIEM, identity, cloud, vulnerability, vendor-risk or incident-management integrations are connected. Avoid entering credentials, personal data, secrets or confidential incident evidence. In India, urgent financial cyber fraud should be reported to the bank/payment provider and 1930; consult current CERT-In directions and applicable sectoral/privacy law with qualified responders.

## Government & Citizen Services Centre Enhancement

Enhanced the existing Global Government Services & Public Administration Centre with:
- Grievance / public-request ageing buckets and escalation overview.
- Aggregate citizen feedback and satisfaction summary.
- Inclusive public-service accessibility and privacy checklist.

All figures are manually entered aggregate data. These tools do not file grievances or RTI requests, access government case records, decide statutory deadlines, determine eligibility, or certify accessibility / legal compliance. Do not enter citizen names, Aadhaar, addresses, phone numbers, case identifiers or sensitive records. Verify applicable service rules and official procedures with the responsible department.

## HR, Employee Welfare & Workforce Management Enhancement

Expanded the existing Company & HR Management section with:
- Leave balance scenario planner (manual opening, credits, approved usage and pending requests).
- Workforce shift coverage and staffing gap estimator.
- Equal-weight KPI review summary with safeguards against automated employment decisions.
- Aggregate training and skills coverage tracker.
- Anonymous aggregate employee welfare pulse summary.

These tools are planning aids only. They do not interpret service rules, approve leave, calculate statutory payroll/benefits, determine staffing safety, or make hiring/promotion/disciplinary decisions. Avoid entering employee names, IDs, medical details, bank data or other sensitive personal information. Validate applicable central/state labour law, service rules, standing orders, collective agreements and organizational policy.

## Global Payroll, Salary, Pension, Provident Fund & Employee Benefits Centre

Added configurable, manual planning tools:
- Gross-to-net salary component estimator.
- User-configured employee and employer provident-fund contribution estimator.
- Employer payroll cost scenario planner.
- Payroll gross-to-net/payment-file reconciliation.
- Simplified retirement corpus withdrawal and income scenario.

These tools do not encode or certify statutory rates, eligibility, wage ceilings, tax treatment, pension rights or official account balances. Users must verify current jurisdiction- and scheme-specific rules. Never enter personal identifiers, bank credentials or sensitive employee records.

## Government Employee Service Rules, Promotions, Increments & Retirement Management Centre

Added manual planning aids:
- Inclusive calendar service timeline with user-entered exclusion days (not a qualifying-service ruling).
- Compound-rate pay progression illustration (not an official pay-matrix fixation).
- Promotion / MACP document-readiness checklist.
- Service book and pay-fixation record audit checklist.
- Retirement and settlement readiness tracker.

Eligibility, qualifying service, promotion, MACP, pay fixation, pension and settlement must be verified against current employer-specific rules and competent-authority records. The tools do not process confidential employee records or make official determinations.

## Global Employee Learning, Training, Skills Development & Career Growth Enhancement

Enhanced the existing Global Skill Development, Professional Training & Certification Centre (no duplicate centre) with:
- Learning pathway milestone and weekly pace review.
- Training cohort seat and trainer-capacity scenario planner.
- Certification renewal preparation date and mentoring/action due-date review.
- Existing skill self-assessment, course budget, training-hour and career development planner remain available.

All figures and dates are user-entered planning aids. The tools do not verify qualifications, accreditation, certificate validity, course quality, trainer competence, or legal renewal requirements. They do not send reminders or connect to LMS, examination, credential issuer, employer HR or training-provider systems. Verify requirements with the issuing body and use accessible, inclusive training practices. Avoid entering learner identities or sensitive personal information.

## Global Employee Grievance, Disciplinary Proceedings, Appeals & Legal Protection Centre

Added employee-facing administrative preparation tools:
- Factual representation / appeal first-draft builder.
- Non-sensitive evidence and document index.
- Disciplinary proceedings record-readiness checklist.
- Grievance / appeal stage and user-entered follow-up tracker.

These tools do not determine legal rights, limitation periods, misconduct, procedural validity, retaliation or remedies. Verify current employer-specific rules and seek qualified local advice where necessary. Avoid entering sensitive personal, medical, financial, witness or privileged information.



## Entrepreneurship, Startup & MSME Planning Enhancement

Enhanced the existing Global Startup, Investment & Partnership Centre (no duplicate centre) with:
- Business model contribution and monthly break-even calculator using user-entered price, variable cost, fixed cost and sales volume.
- MSME cash-flow and runway scenario using available cash, receipts, outflows and a stated minimum buffer.
- Funding application document-readiness checklist for registration, financial records, project report, cash-flow assumptions and scheme verification.
- Existing launch planning, investor-readiness self-assessment, partner due-diligence checklist and official resource links remain available.

These are manual planning aids only. They do not determine Udyam or Startup India status, scheme eligibility, creditworthiness, loan sanction, subsidy approval, valuation or investment returns. Scheme rules, limits, interest rates, collateral/guarantee terms and application windows change; verify current details directly with official portals and the chosen lender. No lender, credit bureau, bank account, government scheme, investor or grant application integration is connected. Never enter passwords, OTPs, bank account numbers or identity-document numbers.


## Global Banking, Credit & Financial Assistance Enhancement

Enhanced the existing Global Banking, Finance, Insurance & Accounting Centre (no duplicate centre) with:
- Household / business loan affordability and monthly budget-impact scenario.
- Side-by-side comparison of two loan offers using entered principal, annual rate, term and upfront fees.
- Business loan debt-service coverage (DSCR) scenario using user-entered monthly operating cash and existing/proposed debt service.
- Credit and financial-assistance application preparation checklist covering records, credit report, APR, charges, rate resets, collateral and lender verification.

All outputs are simplified estimates and manual checklists. They do not generate credit scores, determine eligibility, approve loans, provide an offer, or assess creditworthiness. Loan costs may also include compounding conventions, insurance, taxes, variable-rate resets, penalties and lender-specific charges not captured here. Verify current terms directly with regulated lenders and official government / regulator portals. No bank, credit bureau, lender, payment, or government scheme integration is connected. Never enter OTPs, PINs, passwords, card details or full bank credentials.


## Global Taxation, GST, Income Tax & Compliance Centre

Added a dedicated tax-planning centre with:
- GST taxable-value / inclusive-price calculator and CGST-SGST versus IGST arithmetic using a user-verified rate.
- Aggregate GST output liability, eligible input tax credit and payment reconciliation scenario.
- TDS scenario estimator with user-entered rate, threshold and threshold-base assumption.
- Provisional income-tax arithmetic using a user-entered effective rate and tax already paid / credits.
- Tax filing and compliance readiness checklist, plus official Indian GST, Income Tax, CBIC and India Code links.

These tools are not statutory tax calculators and do not determine applicable rates, tax slabs, eligibility, deductions, filing obligations or due dates. Tax rules depend on jurisdiction, tax year, transaction type, taxpayer status and current notifications. No GST / income-tax portal, return filing, invoice validation, PAN, Aadhaar, bank or payment integration is connected. Verify current official rules and obtain qualified tax review. Never enter passwords, OTPs, identity numbers or bank credentials.


## Global Government Schemes, Subsidies, Grants & Benefits Centre

Added a planning centre with:
- Preliminary screening against user-entered scheme conditions (age, income, residence and category).
- Subsidy estimate using user-entered eligible cost, rate, cap and other assistance.
- Grant budget utilization tracker for approved, spent, committed and matching-contribution amounts.
- Application and disbursement readiness checklist.
- Official India discovery and programme portals: myScheme, National Portal of India, National Scholarship Portal, DBT Bharat, PM-KISAN and Ministry of MSME.

The tools do not confirm eligibility, sanction, selection, benefit entitlement or disbursement, and do not submit applications or connect to government databases. Scheme conditions, application windows, caps, documents and availability must be verified against the latest official notification and responsible department. Never enter passwords, OTPs, Aadhaar/PAN numbers or bank credentials into the planning interface.


## Banking, Digital Payments, UPI, FinTech & Financial Services Enhancements

Expanded the existing Global Banking, Finance, Insurance & Accounting Centre (no duplicate centre) with:
- Merchant settlement reconciliation using gross collections, refunds, user-entered merchant fee / tax rates, chargebacks, reserves and actual bank credit.
- UPI / QR aggregate transaction-count and amount reconciliation.
- Payment-channel cost comparison using provider-contract fee assumptions.
- Digital banking and payment security readiness checklist, including prompt fraud-reporting reminders.

These are offline, manual planning tools. They do not connect to UPI, NPCI, banks, cards, wallets, payment gateways or merchant accounts; cannot initiate, receive, reverse or trace payments; and do not verify transaction authenticity. Fees, tax treatment and settlement rules must be checked against the provider's current contract and applicable rules. Never enter UPI PIN, OTP, CVV, passwords, full card details or bank credentials. For suspected cyber financial fraud in India, contact the bank / provider immediately and use official cybercrime reporting channels, including 1930.


## Global Data Analytics, Business Intelligence, AI Automation & Decision Support Centre

Added:
- KPI target-versus-actual performance review with configurable higher/lower-is-better direction.
- Period-over-period trend comparison with absolute and percentage change.
- Automation opportunity and monthly capacity-value estimator based on user-entered task volume, time saved, labour cost and automation cost.
- Three-option weighted decision matrix with user-defined criteria weights and scores.
- Data quality, governance, privacy, responsible-AI and human-review checklist.

All calculations are local, manual, assumption-based planning aids. No database, spreadsheet, ERP, CRM, BI platform, workflow engine or AI model API is connected by these tools. No automated consequential decisions are made. Do not enter personal, employee, health, financial, confidential or identifiable records. Validate source data, assumptions and outputs; maintain accountable human review, especially for high-impact decisions.


## Recruitment, Attendance & Workforce Intelligence Enhancements

Expanded the existing Global Jobs, Recruitment & Employment Management Centre (no duplicate centre) with:
- Aggregate attendance, approved leave and unplanned absence snapshot.
- Three-shift staffing coverage and reserve-capacity gap planner.
- New-hire 30 / 60 / 90-day onboarding milestone and mentor / training tracker.

Use aggregate, non-identifiable data only. These tools do not connect to attendance devices, HRMS, payroll, applicant tracking systems or government databases. They do not establish statutory attendance, wages, overtime, leave entitlement or labour-law compliance. Shift plans must be reviewed against applicable working-hour, rest, safety, accessibility and collective-agreement requirements. Do not use aggregate indicators or interview scores as standalone hiring, disciplinary, promotion or termination decisions; keep accountable human review and fair, job-related criteria.


## Smart City, Smart Village, Panchayat & Public Infrastructure Centre

Added a dedicated centre with five manual planning tools:
- Community water demand, usable supply and indicative distribution-loss balance.
- Solid-waste collection, source-segregation and processing-capacity review.
- Streetlight energy use, indicative electricity cost and repair backlog.
- Public asset maintenance workload, urgent-case count and indicative budget gap.
- Aggregate civic grievance and public-works follow-up summary.

Includes links to official Indian public-service resources such as eGramSwaraj, Ministry of Panchayati Raj, Jal Jeevan Mission, Swachh Bharat Mission (Gramin), MoHUA and Smart Cities Mission. The centre has no live GIS, utility meter, municipal, tender, grievance, eGramSwaraj or government-record integration. Estimates are planning aids only; they are not engineering certification, water-quality assessment, statutory service-level reporting, land/title determination, procurement approval or official grievance records. Use aggregate non-identifiable data and verify decisions with the competent authority.


## Global Defence, Police, Law Enforcement & Public Safety Administration AI Centre
- Added a local public-safety incident register template with status and administrative review dates.
- Added aggregate service-performance indicators, staff training coverage/budget estimates, and a rights-based governance checklist.
- Scope is non-operational administration and community safety. It does not provide tactical deployment, surveillance, individual risk scoring, or automated enforcement decisions.
- Entries and calculations are browser-local display only; no case-management, police, emergency dispatch, identity, evidence, or government database integration is connected. Do not enter sensitive personal or operational details.
- Metrics and budgets are user-entered planning estimates, not official service standards, legal certification, or procurement quotes. Real incidents must be handled through the competent local authority and applicable emergency channels.


## Global Export–Import & International Trade Centre — Enhancements
- Extended the existing trade centre (no duplicate centre) with an illustrative import landed-cost / duty scenario, foreign-exchange exposure sensitivity calculator, and customs-clearance milestone checklist.
- Existing export landed-cost, export readiness and market-opportunity comparison tools remain in place.
- Calculations use user-entered assumptions only. They are not customs valuation, tariff classification, tax advice, exchange-rate forecasts, or official declarations.
- No live DGFT, ICEGATE, customs broker, bank/FX, shipping carrier, sanctions-screening or trade-data API is connected. Checklist state and results are local page displays, not submitted or persisted records.
- Verify HS code, origin, current tariff, licensing, sanctions/restrictions, valuation, taxes and shipment documents with official authorities and qualified trade professionals before any transaction.


## Global Tourism, Travel, Hotels & Hospitality Management Centre — Enhancements
- Expanded the existing centre (no duplicate centre) with hotel booking-channel net-yield comparison, housekeeping / room-turnover capacity planning, and group-trip budget splitting with contingency.
- Existing travel budget, hotel occupancy / revenue, tour-package profitability and hospitality staffing scenarios remain available.
- All outputs are user-entered planning estimates; staffing capacity and service targets are assumptions, not legal, labour, fire, accessibility or safety standards.
- No live airline, hotel, OTA, booking, payment, weather, visa, border, destination-safety, PMS, channel-manager or housekeeping system integration is connected. Results are displayed locally and are not booking or transaction records.
- Confirm current entry requirements, travel advisories, accessibility, insurance, cancellation conditions and local regulations with official sources and providers before travel.


## Global Retail, E-Commerce, Shopping & Consumer Services Centre — Enhancements
- Expanded the existing centre with returns / refunds / exchange analytics, promotion campaign return scenarios, and aggregate customer repeat-purchase / loyalty summaries.
- Existing inventory reorder, product pricing and margin, order fulfilment costing, customer-service reply drafting and contextual AI companion tools remain in place.
- All calculations use manually entered aggregate figures. Campaign attribution, incremental lift, retention causality, taxes, fees and marketplace policies are not independently verified.
- No live store POS, inventory, marketplace, advertising, payment, refund, CRM, loyalty, courier or customer-account integration is connected. Results are displayed locally and do not execute transactions.
- Avoid entering customer names, addresses, contact details, payment data or other personal information. Verify consumer-protection, product-safety, GST, privacy, advertising and platform rules using current official guidance.


## Global Education, Schools, Universities & Research Management — Enhancements
- University centre: added an admissions seat / application and faculty-supported capacity planner, plus a scholarship fund allocation scenario with reserve and award estimates.
- School centre: added an aggregate learning-support capacity planner to estimate weekly support slots and resource gaps without profiling individual learners.
- Existing university admission/fee/attendance/placement, school classroom/attendance/fee/learning, teaching assessment and online learning/research tools remain in place.
- All new tools use manually entered planning assumptions. They do not determine admission eligibility, allocate or sanction scholarships, assess individual children, certify learning outcomes, or replace institutional policies.
- No live SIS, LMS, ERP, admissions portal, examination board, scholarship database, identity system or research-library account is connected. Avoid entering student names, IDs, contact details, grades linked to identifiable learners, or sensitive information.


## Global Healthcare, Hospitals & Medical Administration Centre — Enhancements
- Added an aggregate diagnostic service capacity and queue planning estimator.
- Added a medical equipment availability and preventive-maintenance overview.
- Added an anonymous patient-experience and complaint-resolution summary dashboard.
- Existing bed occupancy, clinic capacity, staff coverage and medical-supply reorder planners remain available.
- These are administrative planning estimates only. They do not triage, diagnose, prescribe, prioritise patients, determine safe staffing, certify equipment, or assess clinical outcomes.
- No live HIS / EMR, laboratory, pharmacy, diagnostic device, equipment maintenance, appointment or patient-feedback system is connected. Use anonymous aggregate data only; never enter patient identifiers or health records.


## Global Agriculture, Farming, Dairy & AgriTech Centre — Enhancements
- Added a seasonal crop-input budget and break-even sale-price planner.
- Added an irrigation pump energy-consumption and electricity-cost estimator.
- Added a dairy feed-stock cover and reorder quantity planner.
- Existing crop yield/profit, irrigation water volume, dairy daily margin and machinery ownership-cost tools remain in place; the separate agriculture/dairy/food-processing centre also remains available.
- All estimates use manually entered assumptions. They are not crop or feed prescriptions, veterinary advice, guaranteed yields/prices, tariff determinations or procurement orders.
- No live mandi prices, weather, soil, farm sensors, electricity meters, livestock records, supplier, procurement or government scheme integration is connected. Verify local agronomy, veterinary, tariff and official guidance before acting.


## Project-Wide Advanced Module Intelligence Upgrade — December 2026
- The shared module AI companion now offers four modes across eligible non-structural module sections: Explain & Guide, Advanced Analysis, Verified Research and Action Plan.
- Verified Research calls the existing `/api/research` endpoint and displays returned evidence links. The endpoint requires server-side `TAVILY_API_KEY` and `OPENAI_API_KEY`; it returns an explicit insufficient-evidence status when no usable sources are found and flags human review.
- The other modes call the central `/api/chat` endpoint. The shared prompt asks for assumptions, calculation methods, limitations, safe next steps, privacy protection and human review; it must not invent laws, sources, live data or integrations.
- Improved central AI domain detection and domain-specific safety guidance for HR, law/public services, business, healthcare, environment, agriculture, share-market learning, media, education and future technology.
- This is a shared capability upgrade, not proof that every individual module has been separately redesigned or runtime-tested. Existing module-specific calculators remain subject to their own limitations.
- Deployment requirements: Cloudflare Pages Functions with server-side secrets. Never expose provider keys in browser code. Research requires both `TAVILY_API_KEY` and `OPENAI_API_KEY`; chat requires `OPENAI_API_KEY`.
- Source search is not legal or factual certification. Official-domain matching is heuristic, retrieved excerpts can be outdated or incomplete, and citation-to-claim verification is not automated. Open original sources and retain accountable human review.
- No live ERP, HRMS, payroll, hospital, banking, marketplace, farm sensor, government case-management or industrial control systems are connected by this upgrade. Do not submit sensitive personal, health, financial, employee or confidential records.


## Continuous Verification & API Safety Tests
- Added `scripts/verify-project.mjs` to check module-section coverage, duplicate HTML IDs, the shared four-mode AI installer, frontend endpoint wiring, and JavaScript syntax for the installer and both API handlers.
- Added `test/api-handlers.test.mjs` with automated checks for disallowed origins, missing server-side secrets, invalid/oversized chat input, malformed JSON, short research questions, and explicit insufficient-evidence behavior.
- Added GitHub Actions workflow `.github/workflows/verify.yml` to run the static verification and Node.js API tests on pushes to `main`, pull requests, and manual dispatch.
- These checks do not replace browser/device testing, accessibility testing, penetration testing, provider integration tests with real credentials, or validation of every module-specific calculator.

## Project-wide JavaScript syntax repair

- Fixes an apostrophe inside a single-quoted Punjabi research status message that prematurely terminated its JavaScript string.
- A separate legacy exam-practice inline script still has a syntax error and remains under investigation; do not treat all website scripts as validated yet.
- Static parsing is not a substitute for browser, accessibility, API, or end-to-end runtime testing.
