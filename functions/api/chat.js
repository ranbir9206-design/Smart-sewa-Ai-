export async function onRequestPost(context) {
  const { request, env } = context;
  const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  try {
    if (!env.OPENAI_API_KEY) {
      return Response.json({ error: "AI service is not configured yet. Add OPENAI_API_KEY in the hosting environment." }, { status: 503, headers: cors });
    }
    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const language = ["pa", "hi", "en"].includes(body.language) ? body.language : "pa";
    if (!message || message.length > 4000) {
      return Response.json({ error: "Please send a question of up to 4,000 characters." }, { status: 400, headers: cors });
    }
    const languageName = language === "pa" ? "Punjabi" : language === "hi" ? "Hindi" : "English";
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.OPENAI_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content: "You are SMART SEVA AI, a helpful multilingual assistant for employees, families and the public. Answer in " + languageName + " unless the user requests another language. Help with employee services, HR, salary concepts, careers, education, financial literacy, travel and public services. Be clear and practical. Never invent laws, government circulars, deadlines, eligibility or official figures. For legal, employment, tax, pension and investment questions, explain uncertainty and advise checking current official sources or a qualified professional. Do not claim to be a government authority. Do not ask for passwords, OTPs, bank details or unnecessary personal data."
          },
          { role: "user", content: message }
        ],
        temperature: 0.4,
        max_tokens: 900
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      return Response.json({ error: "AI provider error. Check API configuration and account access." }, { status: 502, headers: cors });
    }
    const reply = result.choices?.[0]?.message?.content?.trim();
    if (!reply) return Response.json({ error: "No response was returned. Please try again." }, { status: 502, headers: cors });
    return Response.json({ reply }, { headers: { ...cors, "Cache-Control": "no-store" } });
  } catch (error) {
    return Response.json({ error: "The AI request could not be processed." }, { status: 500, headers: cors });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
