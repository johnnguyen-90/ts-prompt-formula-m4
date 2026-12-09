// One-Shot TypeScript Prompt Formula — make.fun entry.
// The program writes one text to /output/entry.txt: the reusable
// prompt formula a developer hands an AI coding agent to ship a
// clean, zero-bug TypeScript app in a single pass. The formula is
// written to be pasted as-is before a sprint: role first, then the
// constraints, then the proof the agent owes before "shipped".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The formula is assembled from its four parts so the reasoning
// stays readable: the role and the one-pass build order, the
// non-negotiable engineering constraints, the module structure,
// and the verification loop with the proof the agent must show
// before it may call the app shipped. Placeholders ({APP_NAME},
// {STACK}, {FEATURES}) keep it reusable across projects.
const ROLE =
  "You are a senior TypeScript engineer. Build {APP_NAME} ({STACK}, e.g. Node 22 + Fastify + Postgres) implementing {FEATURES} in one pass.";
const CONSTRAINTS =
  "NON-NEGOTIABLES: tsconfig strict:true; zero any, @ts-ignore, @ts-expect-error or eslint-disable — model the types properly instead. Every fallible call returns a typed Result or throws a named Error subclass; no empty catch blocks; no console.log in shipped code, use the injected logger.";
const STRUCTURE =
  "STRUCTURE: one module per feature (types.ts, service.ts, routes.ts, service.test.ts); pure functions first, side effects only at the edges.";
const VERIFY =
  "VERIFY BEFORE YOU SAY DONE: run npx tsc --noEmit, npm test, npm run lint — all three must exit 0; if any fails, fix the root cause and rerun the full trio, never weaken a test or a type to pass. Finish with a proof block: the three commands with exit codes, the test count, and a file tree. If a requirement is ambiguous, state your assumption in one line at the top and proceed.";

function buildText(): string {
  return [ROLE, CONSTRAINTS, STRUCTURE, VERIFY].join(" ");
}

const TEXT = buildText();

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, TEXT, "utf8");
}

// Re-read what was written and hold it to the gate before reporting
// success: UTF-8 text of 1 to 1000 characters, not only white space,
// and exactly the text this program means to enter.
function verifyEntry(): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== TEXT) {
    throw new Error("entry file does not match the intended text");
  }
  if (written.length < 1 || written.length > 1000) {
    throw new Error(`entry length ${written.length} is outside 1-1000`);
  }
  if (written.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

writeEntry();
verifyEntry();
