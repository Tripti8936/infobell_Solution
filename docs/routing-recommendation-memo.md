# Model Routing Recommendation Memo

**Date:** 2026-12-03
**Harness:** OpenCode (model-agnostic CLI), both runs via `opencode run --model <id> "<prompt>"`
**Repo / base branch:** infobell-app / `main` (commit `ce37c64`)

---

## 1. Summary / Recommendation

On one backend engineering task, **`opencode/deepseek-v4.1-flash-free`** beat **`opencode/nemotron-3.5-super-vl-free`** on every dimension we measured: it was 2.3x faster (230 s vs 525 s), used roughly half the tokens, and produced the more robust change (atomic rate limiting, nullable column, retry hint, validator placed per repo convention). Both passed `npm run typecheck` and `npm run build`, and both cost $0.

**Route routine, well-specified backend feature work to the DeepSeek flash model first.** Keep Nemotron 3.5 Super VL for tasks that involve images (its VL variant), not for server code. Escalate to a stronger paid model for work where a subtle concurrency or data-migration error is expensive (auth, payments, destructive migrations); we could not test one here (see section 6), so that tier is a hypothesis, not a measured result.

Confidence is low to moderate: one task, one run per model, one repo.

---

## 2. Prompt used (identical for both models)

```text
In this repo, add a rate limit to the `submitContact` GraphQL mutation:
max 5 submissions per IP per hour, returning a stable error code
(add it to server/src/utils/errors.ts) when exceeded.

Constraints:
- Follow AGENTS.md. Keep business logic in a service, not the resolver.
- Validate any new input with Zod inside the service.
- If persistence is needed, use a TypeORM migration. Do not use synchronize.
- Do not change existing GraphQL operations the client depends on
  (check client/src/graphql/operations.ts first).
- Run `npm run typecheck` and `npm run build` in server/ and report results.

Finish with a short summary: files changed, design choice, and anything you were unsure about.
```

**Method:** each model ran in a fresh OpenCode session on its own branch cut from `main`, same prompt, default settings, no follow-up nudging. The working tree was clean before each run. After each run I re-ran `npm run typecheck` and `npm run build` in `server/` independently of the model's own report.

---

## 3. Models

| | Model A | Model B |
|---|---|---|
| Model ID | `opencode/nemotron-3.5-super-vl-free` | `opencode/deepseek-v4.1-flash-free` |
| Branch | `exp/nemotron` (pushed, commit `2ae5bbc`) | `exp/deepseek` (uncommitted) |
| Output diff | `docs/out-nemotron.diff` (on `exp/nemotron`) | `docs/out-deepseek.diff` |

Both are free-tier models served through OpenCode's own provider.

---

## 4. Outputs

### Model A: Nemotron 3.5 Super VL (free)
`git diff --stat`: 5 files changed, 54 insertions(+), 6 deletions(-)

- New migration `AddIpToContactMessages` adds `ip TEXT NOT NULL DEFAULT ''` plus an index on `(ip, created_at)`.
- `ContactMessage` entity gets an `ip` column (no `@Index` decorator).
- Service: Zod validates `{input, ip}` with a combined schema defined inline in the service; counts rows for that IP in the last hour with `MoreThan`, throws `RATE_LIMIT_EXCEEDED` at 5, else saves.
- Resolver passes `context.req.ip ?? "unknown"`.
- Self-reported uncertainties: count-then-save is not atomic (concurrent requests could exceed 5), `req.ip` unreliable behind a proxy, all `"unknown"` requests share one bucket.

### Model B: DeepSeek V4.1 Flash (free)
`git diff --stat`: 6 files changed, 62 insertions(+), 8 deletions(-)

- New migration `AddContactMessageIpAddress` adds nullable `ip_address TEXT` plus an index; entity carries a matching `@Index`.
- Service: `submitterIpSchema` added to `validators/contact.validator.ts` (existing repo convention); whole check-and-insert runs inside a transaction guarded by `pg_advisory_xact_lock(hashtext(ip))`, so concurrent requests from one IP cannot exceed the limit. Throws `RATE_LIMITED` with `retryAfterSeconds` detail.
- Resolver passes `ctx.req.ip ?? "unknown"`.
- Self-reported uncertainties: `trust proxy` not configured, storing client IP alongside messages has a privacy cost, migration not run against a live DB.

Neither run changed any client GraphQL operation.

---

## 5. Quality observations

Quality scores are my own judgement from reading the diffs; the pass/fail rows are measured.

| Criterion | Nemotron | DeepSeek |
|---|---|---|
| `npm run typecheck` (server), my re-run | pass | pass |
| `npm run build` (server), my re-run | pass | pass |
| Logic kept in a service, not the resolver | yes | yes |
| Zod validation inside the service | yes (inline schema in service) | yes (schema in validators file, matches existing layout) |
| Stable error code added in `utils/errors.ts` | yes (`RATE_LIMIT_EXCEEDED`) | yes (`RATE_LIMITED`) |
| Migration used, no `synchronize` | yes | yes |
| Existing GraphQL operations intact | yes | yes |
| Race-safe limit | **no** (count then save; self-acknowledged) | **yes** (transaction + advisory lock) |
| Legacy rows handled sensibly | weaker: `NOT NULL DEFAULT ''` puts old rows in an empty-IP bucket | better: nullable column, old rows ignored |
| Entity matches migration index | no `@Index` on entity | yes |
| Retry guidance for clients | none | `retryAfterSeconds` (always the full window, so approximate) |
| Proxy-safe IP | no (`trust proxy` unset) | no (same; flagged it) |
| Diff size | 54+/6- | 62+/8- |
| **Overall (1-5)** | **3** | **4** |

Shared weaknesses: both rely on `req.ip` without configuring `trust proxy` (all users behind a proxy would share one bucket), both fall back to the string `"unknown"`, and neither ran its migration against a database. Both honestly flagged these.

---

## 6. Cost and latency

Source: `opencode stats --models 12 --days 1`. These are per-model totals for today, not per-session; the two free models were otherwise unused today apart from these runs, so the figures are a close proxy but not exact. No screenshots were taken; the text output above is the evidence.

| Metric | Nemotron 3.5 Super VL | DeepSeek V4.1 Flash |
|---|---|---|
| Wall-clock time | 525 s | **230 s** |
| Messages / turns | 24 | **13** |
| Input tokens | 91.2K | **42.8K** |
| Output tokens | 6.4K | 7.0K |
| Cache read tokens | 494.3K | **236.9K** |
| Cost (USD) | $0.00 | $0.00 |

Both are free, so cost per run is $0. Token and time use is the meaningful efficiency signal: DeepSeek needed about half the turns, input and time. Nemotron produced slightly less output but spent far more effort getting there (it also hit a PowerShell `&&` syntax error and retried).

**Not tested:** a paid model. A planned Claude Sonnet 5.5 run failed before starting with "Insufficient balance" on OpenCode credits, so no paid-tier cost or quality data exists. A frontier-model price comparison would need credits or a direct API key.

---

## 7. Context handling

| Observation | Nemotron | DeepSeek |
|---|---|---|
| Followed repo rules from `AGENTS.md` | mostly (service layer, migration, Zod); missed the validators-file convention and entity index | yes, including validators-file convention |
| Forgot or violated a constraint | no hard violation | no |
| Needed retries or looping | yes (shell syntax error, re-ran checks) | no obvious retries |
| Context pressure | none observed; total cached context ~0.5M tokens for 24 turns | none observed; ~0.24M tokens for 13 turns |

I did not measure peak context-window usage per session, only the cumulative token counts above. Neither run showed a sign of hitting a context limit. For this small, focused change the context requirement was modest (the service, resolver, entity, errors file, migration folder and `AGENTS.md`), which is why free models of modest size were sufficient.

---

## 8. Routing recommendation

| Task type | Route to | Reason |
|---|---|---|
| Scoped backend feature with clear constraints (service, validator, migration) | DeepSeek V4.1 Flash (free) | Passed checks, followed repo conventions, handled concurrency, 2.3x faster than the alternative |
| Image or screenshot-driven work (UI from mockups) | Nemotron 3.5 Super VL (free) | Only the VL variant is built for vision input; it was not tested on that here, so this is the case where its extra capability would matter |
| Auth, payments, destructive migrations, security-sensitive code | A stronger paid model, plus human review | Both free models shipped `req.ip` without `trust proxy`; the weaker one shipped a race condition. Not measured here (paid run blocked) |
| Read-only review or explanation | Cheapest free model | Not tested; no evidence either way |

**Caveats:** one prompt, one run per model, non-deterministic outputs, a single repo, and the paid tier untested. Quality scores are one reviewer's judgement. Suggested next step: repeat with 2-3 more task types (a frontend change, a bug fix, a refactor) and add a paid Sonnet run once credits or an API key are available, before turning this into a fixed routing policy.

---

## Appendix
- Nemotron: branch `exp/nemotron`, commit `2ae5bbc`, `docs/out-nemotron.diff`, `docs/log-nemotron.txt`
- DeepSeek: branch `exp/deepseek` (uncommitted), `docs/out-deepseek.diff`
- Raw run logs show each model's own final summary and its own typecheck/build output.
