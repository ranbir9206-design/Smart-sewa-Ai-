import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function loadHandlers(path) {
  const source = readFileSync(path, "utf8").replace(/^export /gm, "");
  return new Function(source + "\nreturn { onRequestPost, onRequestOptions };")();
}
const chat = loadHandlers("functions/api/chat.js");
const research = loadHandlers("functions/api/research.js");
const post = (url, body, headers = {}) => new Request(url, {
  method: "POST",
  headers: { "Content-Type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body)
});

test("chat rejects a foreign origin", async () => {
  const response = await chat.onRequestPost({ request: post("https://app.example/api/chat", { message: "Hello SMART SEVA" }, { Origin: "https://evil.example" }), env: {} });
  assert.equal(response.status, 403);
});
test("chat reports missing server-side provider secret", async () => {
  const response = await chat.onRequestPost({ request: post("https://app.example/api/chat", { message: "Please explain my leave rules." }), env: {} });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /OPENAI_API_KEY/);
});
test("chat validates message length and emptiness before provider call", async () => {
  const env = { OPENAI_API_KEY: "test-only-placeholder" };
  const empty = await chat.onRequestPost({ request: post("https://app.example/api/chat", { message: "  " }), env });
  const long = await chat.onRequestPost({ request: post("https://app.example/api/chat", { message: "x".repeat(4001) }), env });
  assert.equal(empty.status, 400);
  assert.equal(long.status, 400);
});
test("chat returns a controlled error for malformed JSON", async () => {
  const response = await chat.onRequestPost({ request: post("https://app.example/api/chat", "{not-json"), env: { OPENAI_API_KEY: "test-only-placeholder" } });
  assert.equal(response.status, 400);
});
test("research rejects a foreign origin", async () => {
  const response = await research.onRequestPost({ request: post("https://app.example/api/research", { question: "Explain this topic clearly." }, { Origin: "https://evil.example" }), env: {} });
  assert.equal(response.status, 403);
});
test("research reports missing server-side secrets", async () => {
  const response = await research.onRequestPost({ request: post("https://app.example/api/research", { question: "Explain this topic clearly." }), env: {} });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /TAVILY_API_KEY/);
});
test("research validates short questions before provider calls", async () => {
  const response = await research.onRequestPost({ request: post("https://app.example/api/research", { question: "short" }), env: { TAVILY_API_KEY: "test-only", OPENAI_API_KEY: "test-only" } });
  assert.equal(response.status, 400);
});
test("research returns an explicit insufficient-evidence result when search has no usable sources", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ results: [] }), { status: 200, headers: { "Content-Type": "application/json" } });
  try {
    const response = await research.onRequestPost({ request: post("https://app.example/api/research", { question: "What is the official rule for this employment topic?", language: "en" }), env: { TAVILY_API_KEY: "test-only", OPENAI_API_KEY: "test-only" } });
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.status, "insufficient_evidence");
    assert.equal(data.review_required, true);
    assert.deepEqual(data.evidence, []);
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test("chat routes Punjabi, Hindi and English questions to the matching AI domains", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, payload: JSON.parse(options.body) });
    return new Response(JSON.stringify({ choices: [{ message: { content: "Mock SMART SEVA reply" } }] }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  };
  const samples = [
    { language: "pa", message: "ਮੇਰੀ ਤਨਖਾਹ ਅਤੇ ਛੁੱਟੀ ਦੇ ਨਿਯਮ ਸਮਝਾਓ", domain: "employee_hr", promptLanguage: "Punjabi" },
    { language: "hi", message: "मुझे बैंक और बीमा की जानकारी चाहिए", domain: "banking_financial_services", promptLanguage: "Hindi" },
    { language: "en", message: "Help me plan tourism and hotel services", domain: "tourism_hospitality", promptLanguage: "English" },
    { language: "en", message: "Explain retail e-commerce inventory", domain: "retail_consumer_services", promptLanguage: "English" },
    { language: "pa", message: "ਬਿਜਲੀ ਅਤੇ ਊਰਜਾ ਬਚਤ ਬਾਰੇ ਦੱਸੋ", domain: "energy_utilities", promptLanguage: "Punjabi" },
    { language: "hi", message: "परिवहन और लॉजिस्टिक्स समझाइए", domain: "transport_logistics", promptLanguage: "Hindi" }
  ];
  try {
    for (const sample of samples) {
      const response = await chat.onRequestPost({
        request: post("https://app.example/api/chat", { message: sample.message, language: sample.language }),
        env: { OPENAI_API_KEY: "test-only-placeholder" }
      });
      assert.equal(response.status, 200, sample.domain);
      const data = await response.json();
      assert.equal(data.reply, "Mock SMART SEVA reply");
      assert.ok(data.domains.includes(sample.domain), sample.domain);
    }
    assert.equal(calls.length, samples.length);
    for (let index = 0; index < samples.length; index += 1) {
      assert.match(calls[index].payload.messages[0].content, new RegExp(samples[index].promptLanguage));
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat can identify more than one topic in a single question", async () => {
  const originalFetch = globalThis.fetch;
  let sentPayload;
  globalThis.fetch = async (_url, options) => {
    sentPayload = JSON.parse(options.body);
    return new Response(JSON.stringify({ choices: [{ message: { content: "Combined guidance" } }] }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  };
  try {
    const response = await chat.onRequestPost({
      request: post("https://app.example/api/chat", { message: "Help with employee salary and legal court rules", language: "en" }),
      env: { OPENAI_API_KEY: "test-only-placeholder" }
    });
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.ok(data.domains.includes("employee_hr"));
    assert.ok(data.domains.includes("law_public_services"));
    assert.match(sentPayload.messages[0].content, /employee_hr/);
    assert.match(sentPayload.messages[0].content, /law_public_services/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat converts provider failures into a safe 502 response", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response("provider unavailable", { status: 429 });
  try {
    const response = await chat.onRequestPost({
      request: post("https://app.example/api/chat", { message: "Hello", language: "en" }),
      env: { OPENAI_API_KEY: "test-only-placeholder" }
    });
    assert.equal(response.status, 502);
    assert.match((await response.json()).error, /provider error/i);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat preflight allows the same origin and blocks an unapproved origin", async () => {
  const sameOrigin = await chat.onRequestOptions({
    request: new Request("https://app.example/api/chat", { method: "OPTIONS", headers: { Origin: "https://app.example" } }),
    env: {}
  });
  const foreignOrigin = await chat.onRequestOptions({
    request: new Request("https://app.example/api/chat", { method: "OPTIONS", headers: { Origin: "https://evil.example" } }),
    env: {}
  });
  assert.equal(sameOrigin.status, 204);
  assert.equal(sameOrigin.headers.get("Access-Control-Allow-Origin"), "https://app.example");
  assert.equal(foreignOrigin.status, 403);
});
