import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function loadHandlers(path) {
  const source = readFileSync(path, "utf8").replace(/^export /gm, "");
  return new Function(source + "\\nreturn { onRequestPost, onRequestOptions };")();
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
