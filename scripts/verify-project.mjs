import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const html = readFileSync("index.html", "utf8");
const chat = readFileSync("functions/api/chat.js", "utf8");
const research = readFileSync("functions/api/research.js", "utf8");
const readme = readFileSync("README.md", "utf8");
const failures = [];
const sections = [...html.matchAll(/<section\\b[^>]*id=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/gi)].map(match => match[1]);
const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];

if (sections.length < 50) failures.push("Expected at least 50 sectioned modules; found " + sections.length);
if (duplicates.length) failures.push("Duplicate HTML IDs: " + duplicates.join(", "));
if (!html.includes("function smartModuleAIInstall()")) failures.push("Shared module AI installer is missing.");
for (const mode of ["AI Assistant — Explain & Guide", "Advanced Analysis — Compare & Calculate", "Verified Research — Find Sources", "Action Plan — Next Steps"]) {
  if (!html.includes(mode)) failures.push("Shared AI mode missing: " + mode);
}
if (!html.includes("fetch('/api/chat'") || !html.includes("fetch('/api/research'")) failures.push("Shared AI endpoints are not both connected in the frontend.");
if (!chat.includes("export async function onRequestPost") || !research.includes("export async function onRequestPost")) failures.push("Expected Cloudflare Pages POST handlers are missing.");
if (!readme.includes("Project-Wide Advanced Module Intelligence Upgrade")) failures.push("README does not document the project-wide AI upgrade.");

const start = html.indexOf("function smartModuleAIInstall(){");
const marker = "\\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',smartModuleAIInstall);else smartModuleAIInstall();";
const end = html.indexOf(marker, start);
if (start < 0 || end < 0) failures.push("Could not isolate the shared module AI installer for syntax validation.");
else {
  const installer = html.slice(start, end + marker.length);
  const check = spawnSync(process.execPath, ["--check"], { input: installer, encoding: "utf8" });
  if (check.status !== 0) failures.push("Shared AI installer syntax error: " + (check.stderr || check.stdout).trim());
}
for (const [name, source] of [["chat.js", chat], ["research.js", research]]) {
  const check = spawnSync(process.execPath, ["--input-type=module", "--check"], { input: source, encoding: "utf8" });
  if (check.status !== 0) failures.push(name + " syntax error: " + (check.stderr || check.stdout).trim());
}
console.log("SMART SEVA AI project verification");
console.log("Sectioned modules:", sections.length);
console.log("HTML IDs:", ids.length);
console.log("Duplicate IDs:", duplicates.length);
console.log("Shared AI modes: 4");
console.log("API handlers: chat + research");
if (failures.length) {
  for (const failure of failures) console.error("FAIL:", failure);
  process.exitCode = 1;
} else {
  console.log("PASS: all configured static checks passed.");
}
