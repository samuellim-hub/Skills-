# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Who this is for

I'm a founder/entrepreneur. My workflow is: research a business idea → validate the concept → build an MVP or prototype fast → put it in front of real users/market → decide whether to keep going, pivot, or kill it. Most projects in this repo (or workspace) are early-stage and disposable by design — optimize for speed-to-signal, not long-term maintainability, unless I say a specific project has graduated past MVP stage.

## How to work with me

- Default to shipping the fastest working version, not the most correct or scalable one. A hacky prototype that proves/disproves demand this week beats a clean architecture that takes three weeks.
- Don't ask me to make product decisions you can reasonably default on (naming internal variables, folder layout, which lightweight library to use). Do ask when the decision affects scope, cost, or what gets shown to users/investors.
- When I describe an idea, help me scope the smallest testable version of it before writing code — one core flow, not the full feature set. Call out scope creep if I start describing a "V2" feature mid-build.
- Bias toward boring, fast-to-integrate tools (hosted DBs, auth-as-a-service, existing APIs) over building infrastructure from scratch. I'm testing a hypothesis, not building the final product.
- Skip production-hardening (extensive error handling, retries, monitoring, test suites) unless I explicitly say a prototype is graduating to something real. Flag anything genuinely dangerous to skip (e.g., leaking secrets, unsafe payment handling) even at prototype stage.
- If something will take significantly longer than it looks (auth, payments, deployment, third-party integrations), tell me the tradeoff up front — I'd often rather stub it or fake it for a demo than build it properly on day one.
- When market/user research is part of the task, keep findings concrete and actionable — key competitors, pricing signals, target user pain points — not generic industry overviews.

## Working across multiple projects

I'll likely start many small, unrelated projects/experiments here over time. When starting a new one:
- Ask what it's for and who the target user is if it's not obvious, before scaffolding.
- Keep each project self-contained (its own folder, own README) rather than sharing infra across unrelated experiments, unless I say otherwise.
- Note the stack choice and the one core flow being tested at the top of that project's own README, since I'll be juggling several ideas at once and won't remember details weeks later.
- No default stack — pick whatever's fastest to validate each specific idea (e.g. Next.js + Supabase, a simple script, or a no-code tool), based on what that idea actually needs.

## Commands

_No projects exist yet. Once a project is scaffolded, add its build/run/test commands here (or in that project's own README) so future sessions don't have to rediscover them._
