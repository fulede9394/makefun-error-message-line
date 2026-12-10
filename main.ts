// Funniest Error Message for Real Life — entry program.
//
// Writes one error message to /output/entry.txt. The joke borrows a
// real HTTP status: 429 means the client sent too many requests and
// the server is rate-limiting it. Pointed at a mother fielding the
// fourth "what's for dinner" of the afternoon, the code stops being
// decoration and becomes the punchline's mechanism.
// Retry-After: whenever dinner is ready, and not a minute sooner.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

interface FaultReport {
  statusCode: number;
  statusText: string;
  detail: string;
  destination: string;
  limits: { minChars: number; maxChars: number; maxWords: number };
}

const report: FaultReport = {
  statusCode: 429,
  statusText: "Too many requests",
  detail:
    "Mom has rate-limited further questions about what's for dinner.",
  destination: "/output/entry.txt",
  limits: { minChars: 1, maxChars: 180, maxWords: 25 },
};

function render(r: FaultReport): string {
  return `Error ${r.statusCode}: ${r.statusText} — ${r.detail}`;
}

function validate(text: string, limits: FaultReport["limits"]): string[] {
  const faults: string[] = [];
  if (text.trim().length === 0) {
    faults.push("the error message is empty, which is its own error");
  }
  if (text.length < limits.minChars || text.length > limits.maxChars) {
    faults.push(
      `entry runs ${text.length} characters, outside ${limits.minChars}-${limits.maxChars}`,
    );
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > limits.maxWords) {
    faults.push(`entry runs ${words} words, over the ${limits.maxWords} allowed`);
  }
  if (/[\r\n]/.test(text)) {
    faults.push("the error message must stay on one line");
  }
  return faults;
}

async function main(): Promise<void> {
  const text = render(report);
  const faults = validate(text, report.limits);
  if (faults.length > 0) {
    for (const fault of faults) {
      console.error(`refusing to raise: ${fault}`);
    }
    process.exitCode = 1;
    return;
  }
  await mkdir(dirname(report.destination), { recursive: true });
  await writeFile(report.destination, text, "utf8");
  console.log(`wrote ${text.length} characters to ${report.destination}`);
}

main();
