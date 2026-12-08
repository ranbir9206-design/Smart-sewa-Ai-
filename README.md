# SMART SEVA AI

India-first multilingual digital support platform for employees, families, organisations and the public. Initial languages: Punjabi, Hindi and English.

## Current features
- Responsive service landing page
- Service search and language switch
- Monthly savings calculator
- Salary estimate calculator
- Official letter draft generator
- AI chat interface (frontend)
- Secure AI chat endpoint for Cloudflare Pages Functions

## AI connection and deployment

The AI chat endpoint is in `functions/api/chat.js` and uses the OpenAI API. It is designed for **Cloudflare Pages** deployment.

1. Connect this GitHub repository to a Cloudflare Pages project.
2. Use the repository root as the build output directory. No build command is required for this static HTML project.
3. In Cloudflare Pages project settings, add an encrypted environment variable named `OPENAI_API_KEY` containing your own API key.
4. Optional: add `OPENAI_MODEL` with a model available to your API account. The default is `gpt-4.1-mini`.
5. Redeploy the Pages project and test the AI chat on the deployed domain.

Never put the API key in `index.html`, GitHub files, or a public message. API usage may incur charges according to the provider's pricing. The chat will show a configuration error until the backend is deployed and the secret is set.

## Important limitations
- The AI chat code is committed, but it is **not live-connected until Cloudflare Pages is deployed and the API secret is configured**.
- The salary calculator and letter generator run in the browser and are estimates/templates, not official determinations.
- No user accounts, saved chat history, department integrations, or live government-data integrations are implemented yet.
- Do not enter passwords, OTPs, bank details, or confidential employee records.
- Verify employment, legal, tax, pension and investment guidance with current official sources or qualified professionals.

## Planned roadmap
1. Deploy and test the AI chat endpoint.
2. Add leave and retirement estimate tools with clearly stated assumptions.
3. Add trusted official-source references for employment and public-service answers.
4. Build secure user accounts and organisation-specific workflows only after privacy and security review.
5. Expand country by country with local laws and languages.

## Repository
https://github.com/ranbir9206-design/Smart-sewa-Ai-
