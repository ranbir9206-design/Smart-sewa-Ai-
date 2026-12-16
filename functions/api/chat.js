// SMART SEVA AI — Central AI Brain / domain-aware assistant
// Cloudflare Pages Function: POST /api/chat
// Required server-side secret: OPENAI_API_KEY. Never place provider keys in frontend code.

const MAX_BODY_BYTES = 12_000;
const MAX_MESSAGE_CHARS = 4_000;
const MAX_HISTORY_ITEMS = 8;
const MAX_HISTORY_CHARS = 8_000;

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers }
  });
}

function detectDomain(message) {
  const text = message.toLowerCase();
  const rules = [
    ["employee_hr", /\b(salary|pay|leave|pension|gratuity|employee|service book|hr|payroll|increment|da|hra)\b|ਤਨਖਾਹ|ਛੁੱਟੀ|ਪੈਨਸ਼ਨ|ਕਰਮਚਾਰੀ|वेतन|छुट्टी|कर्मचारी/],
    ["law_public_services", /\b(law|legal|court|complaint|grievance|government|panchayat|rule|act|rights|scheme)\b|ਕਾਨੂੰਨ|ਅਦਾਲਤ|ਸ਼ਿਕਾਇਤ|ਸਰਕਾਰੀ|ਨਿਯਮ|ਹੱਕ|कानून|शिकायत/],
    ["business_company", /\b(business|startup|company|enterprise|msme|profit|marketing|compliance|factory)\b|ਕਾਰੋਬਾਰ|ਕੰਪਨੀ|ਮੁਨਾਫ਼ਾ|ਉਦਯੋਗ|व्यापार|कंपनी/],
    ["healthcare", /\b(hospital|healthcare|clinic|patient|medical|nurse|doctor|bed occupancy|pharmacy)\b|ਸਿਹਤ|ਹਸਪਤਾਲ|ਮਰੀਜ਼|ਡਾਕਟਰ|अस्पताल|स्वास्थ्य/],
    ["environment_sustainability", /\b(environment|climate|carbon footprint|emissions|pollution|recycling|sustainability|renewable|water conservation)\b|ਵਾਤਾਵਰਣ|ਜਲਵਾਯੂ|ਪ੍ਰਦੂਸ਼ਣ|ਰੀਸਾਈਕਲ|पर्यावरण|जलवायु|प्रदूषण/],
    ["agriculture", /\b(farm|farming|crop|agriculture|soil|irrigation|tractor|dairy|fertilizer)\b|ਖੇਤੀ|ਫਸਲ|ਮਿੱਟੀ|ਸਿੰਚਾਈ|ਕਿਸਾਨ|खेती|फसल|किसान/],
    ["share_market", /\b(share market|stock|shares|nse|bse|ipo|mutual fund|etf|equity|portfolio|investment)\b|ਸ਼ੇਅਰ|ਸਟਾਕ|ਨਿਵੇਸ਼|ਮਿਊਚੁਅਲ ਫੰਡ|शेयर|निवेश/],
    ["music_film", /\b(music|song|singer|film|movie|cinema|ott|script|copyright|royalty)\b|ਸੰਗੀਤ|ਗਾਣਾ|ਫਿਲਮ|ਗੀਤ|ਕਾਪੀਰਾਈਟ|संगीत|फिल्म/],
    ["education_career", /\b(exam|study|school|college|career|job|resume|interview|recruitment)\b|ਇਮਤਿਹਾਨ|ਪੜ੍ਹਾਈ|ਨੌਕਰੀ|ਕੈਰੀਅਰ|परीक्षा|पढ़ाई|नौकरी/],
    ["tourism_hospitality", /\b(tourism|travel|hotel|hospitality|tourist|itinerary|visa|booking|accommodation)\b|ਸੈਰ-ਸਪਾਟਾ|ਯਾਤਰਾ|ਹੋਟਲ|पर्यटन|यात्रा|होटल/],
    ["retail_consumer_services", /\b(retail|e-commerce|ecommerce|shopping|consumer|customer service|inventory|refund|returns|delivery)\b|ਖਰੀਦਦਾਰੀ|ਵਪਾਰ|ਗਾਹਕ|ਰਿਟੇਲ|ऑनलाइन खरीदारी|उपभोक्ता|ग्राहक/],
    ["energy_utilities", /\b(energy|electricity|power|solar|renewable energy|electricity bill|energy saving)\b|ਊਰਜਾ|ਬਿਜਲੀ|ਸੂਰਜੀ|ऊर्जा|बिजली|सौर ऊर्जा/],
    ["banking_financial_services", /\b(bank|banking|insurance|loan|credit|debit card|interest rate|fixed deposit|fd|account|upi|payment|budget|saving)\b|ਬੈਂਕ|ਬੀਮਾ|ਕਰਜ਼ਾ|ਵਿਆਜ|ਖਾਤਾ|ਬਚਤ|भुगतान|बैंक|बीमा|ऋण|बचत/],
    ["transport_logistics", /\b(transport|logistics|supply chain|freight|shipment|warehouse|fleet|delivery route|cargo|vehicle)\b|ਆਵਾਜਾਈ|ਲਾਜਿਸਟਿਕਸ|ਸਪਲਾਈ ਚੇਨ|ਮਾਲ ਢੁਆਈ|ਟਰਾਂਸਪੋਰਟ|परिवहन|लॉजिस्टिक्स|आपूर्ति श्रृंखला|माल ढुलाई/],
    ["future_technology", /\b(ai|artificial intelligence|robot|brain computer|chip|space|mars|moon|technology|automation)\b|ਤਕਨਾਲੋਜੀ|ਦਿਮਾਗ|ਅੰਤਰਿਕਸ਼|ਮੰਗਲ|ਚੰਦਰਮਾ|तकनीक|अंतरिक्ष/]
  ];
  const matches = rules.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
  return matches.length ? matches : ["general"];
}

function domainGuidance(domains) {
  const guidance = {
    employee_hr: "For employment/HR: ask for country, state, employer type and applicable service rules when material. Never invent circular numbers, leave entitlements or calculations. Show assumptions and formulae.",
    law_public_services: "For legal/public-service topics: identify jurisdiction and effective date, prioritize official legislation and government sources, and recommend qualified legal review for case-specific action.",
    business_company: "For business/company topics: distinguish assumptions from verified facts; show costs, risks and alternatives; do not fabricate audited financials or regulatory status.",
    healthcare: "For healthcare administration: protect patient privacy, do not diagnose or prescribe, and defer clinical decisions to qualified professionals and local protocols.",
    environment_sustainability: "For environment and climate: distinguish user-entered estimates from verified measurements; state methodology and emission-factor uncertainty; do not claim regulatory compliance or carbon-credit eligibility.",
    agriculture: "For agriculture: ask for region, crop, season, soil and water context if needed. Prefer local agricultural universities and official advisories; do not prescribe chemicals or exact doses without authoritative label/advisory support.",
    share_market: "For markets: education and general analysis only, not personalized buy/sell instructions or guaranteed returns. Never invent live prices, ratios or filings. Explain risk and source/date limitations; suggest a SEBI-registered investment adviser for personalized advice.",
    music_film: "For music/film: cover creative, production and business planning while flagging copyright, licensing, consent and rights-clearance needs.",
    education_career: "For education/career: give practical learning plans and distinguish official eligibility criteria from general preparation suggestions.",
    tourism_hospitality: "For tourism and travel: ask for destination, dates, budget, nationality and relevant accessibility needs when material. Visa, entry, safety and booking rules must be checked against current official sources; never guarantee admission or availability.",
    retail_consumer_services: "For retail and consumer services: distinguish estimates from actual prices, stock and delivery availability. Explain consumer rights carefully and direct disputes to the relevant official consumer-protection channel; do not promise refunds or outcomes.",
    energy_utilities: "For energy and utilities: show assumptions and units in savings estimates; distinguish user-entered bills from verified tariffs. Do not claim grid connection, subsidy eligibility or regulatory compliance without current official confirmation.",
    banking_financial_services: "For banking and financial services: explain products and calculations with clear assumptions, distinguish guaranteed terms from variable rates, never request account numbers, PINs, OTPs or credentials, and direct account-specific disputes to the bank and relevant official regulator or ombudsman.",
    transport_logistics: "For transport and logistics: distinguish planning estimates from live schedules, rates, tracking and capacity. Ask for origin, destination, cargo type and date when material; check current permits, safety and customs requirements against official sources.",
    future_technology: "For emerging technology: distinguish deployed capabilities, prototypes, research proposals and speculation. Never claim mind-reading, operational brain chips or space-settlement capability without evidence.",
    general: "For general questions: be practical, concise and transparent about uncertainty."
  };
  return domains.map(name => guidance[name]).join("\n");
}
function validHistory(value) {
  if (!Array.isArray(value)) return [];
  let remaining = MAX_HISTORY_CHARS;
  const result = [];
  for (const item of value.slice(-MAX_HISTORY_ITEMS)) {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") continue;
    const content = item.content.trim().slice(0, Math.min(2000, remaining));
    if (!content) continue;
    result.push({ role: item.role, content });
    remaining -= content.length;
    if (remaining <= 0) break;
  }
  return result;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("Origin");
  const requestOrigin = new URL(request.url).origin;
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
  if (origin && origin !== requestOrigin && !allowed.includes(origin)) {
    return json({ error: "Origin is not allowed." }, 403);
  }
  const cors = origin ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } : {};
  if (!env.OPENAI_API_KEY) {
    return json({ error: "AI service is not configured. Add OPENAI_API_KEY as a server-side hosting secret." }, 503, cors);
  }
  try {
    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_BODY_BYTES) return json({ error: "Request is too large." }, 413, cors);
    const raw = await request.arrayBuffer();
    if (raw.byteLength > MAX_BODY_BYTES) return json({ error: "Request is too large." }, 413, cors);
    let body;
    try { body = JSON.parse(new TextDecoder().decode(raw)); }
    catch { return json({ error: "Invalid JSON request." }, 400, cors); }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    const language = ["pa", "hi", "en"].includes(body.language) ? body.language : "pa";
    if (!message || message.length > MAX_MESSAGE_CHARS) {
      return json({ error: "Please send a question of up to 4,000 characters." }, 400, cors);
    }
    const languageName = language === "pa" ? "Punjabi" : language === "hi" ? "Hindi" : "English";
    const domains = detectDomain(message);
    const system = [
      "You are SMART SEVA AI, the central multilingual assistant connecting employee services, HR, public services, law guidance, family tools, education, careers, business, companies, agriculture, music, film, share-market learning and future-technology research.",
      "Answer in " + languageName + " unless the user asks for another language. Be clear, structured, practical and honest.",
      "Detected topic areas: " + domains.join(", ") + ".",
      domainGuidance(domains),
      "Do not claim that you searched the live web, checked a current source, or verified a document unless a connected research tool actually supplied that evidence. If current facts are needed and no sources are provided, say they need verification.",
      "Never invent laws, government circulars, deadlines, eligibility, official figures, market prices, company filings, crop advisories or citations.",
      "Do not claim to be a government authority, lawyer, doctor, accountant or financial adviser. Do not request passwords, OTPs, bank credentials, Aadhaar or PAN.",
      "For high-impact matters, explain uncertainty and recommend checking primary official sources or a qualified professional.",
      "Keep responses focused; ask at most one essential clarifying question when needed."
    ].join(" ");
    const history = validHistory(body.history);
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4.1-mini",
        messages: [{ role: "system", content: system }, ...history, { role: "user", content: message }],
        temperature: 0.3,
        max_tokens: 1000
      })
    });
    if (!upstream.ok) return json({ error: "AI provider error. Check server-side API configuration and provider access." }, 502, cors);
    const result = await upstream.json();
    const reply = result.choices?.[0]?.message?.content?.trim();
    if (!reply) return json({ error: "No response was returned. Please try again." }, 502, cors);
    return json({ reply, domains, mode: "central_ai_assistant" }, 200, cors);
  } catch {
    return json({ error: "The AI request could not be processed." }, 500, cors);
  }
}

export async function onRequestOptions(context) {
  const { request, env } = context;
  const origin = request.headers.get("Origin");
  const requestOrigin = new URL(request.url).origin;
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
  if (origin && origin !== requestOrigin && !allowed.includes(origin)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: {
      ...(origin ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } : {}),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400"
    }
  });
}
