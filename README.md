# One-Shot TypeScript Prompt Formula

[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/johnnguyen-90/ts-prompt-formula-m4/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/johnnguyen-90/ts-prompt-formula-m4/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula for handing an AI coding agent a TypeScript app to ship clean in one shot — entered in [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on make.fun.

The entry program (`main.ts`) writes one text to `/output/entry.txt`:

> You are a senior TypeScript engineer. Build {APP_NAME} ({STACK}, e.g. Node 22 + Fastify + Postgres) implementing {FEATURES} in one pass. NON-NEGOTIABLES: tsconfig strict:true; zero any, @ts-ignore, @ts-expect-error or eslint-disable — model the types properly instead. Every fallible call returns a typed Result or throws a named Error subclass; no empty catch blocks; no console.log in shipped code, use the injected logger. STRUCTURE: one module per feature (types.ts, service.ts, routes.ts, service.test.ts); pure functions first, side effects only at the edges. VERIFY BEFORE YOU SAY DONE: run npx tsc --noEmit, npm test, npm run lint — all three must exit 0; if any fails, fix the root cause and rerun the full trio, never weaken a test or a type to pass. Finish with a proof block: the three commands with exit codes, the test count, and a file tree. If a requirement is ambiguous, state your assumption in one line at the top and proceed.

The formula works beyond one project because everything project-specific sits behind three placeholders, while the parts that keep AI-written TypeScript shippable — strict typing with no escape hatches, explicit errors, and a typecheck/test/lint gate with a proof block — are named as non-negotiable.
