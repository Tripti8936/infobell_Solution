# Model Routing Recommendation Memo

**Tool used:** OpenCode (a coding tool that works with many different AI models)
**Project:** infobell-app, starting from the `main` branch

---

## 1. What I did

I gave the **same coding task** to **two different AI models** using OpenCode, then compared their results on quality, cost and context. The aim is to decide which model we should use for which kind of task (this is called "routing").

## 2. The task (prompt)

I used the same prompt for both models:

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

**Why this task:** it touches several parts of the project (service, validation, database migration, error codes), and it has clear rules in `AGENTS.md`, so it is easy to check whether a model followed them.

**How I kept it fair:** each model ran in a new session on its own branch created from `main`, with the same prompt and default settings. After each run I ran `npm run typecheck` and `npm run build` myself instead of just trusting the model.

---

## 3. Models used

| | Model A | Model B |
|---|---|---|
| Model ID | `opencode/nemotron-3.5-super-vl-free` | `opencode/deepseek-v4.1-flash-free` |
| Git branch | `exp/nemotron` | `exp/deepseek` |
| Saved output | `docs/out-nemotron.diff` | `docs/out-deepseek.diff` |

Both models are free in OpenCode. I first wanted to compare with Claude Sonnet 5.5, but that run failed with an "Insufficient balance" error because OpenCode credits are paid. So both final models are free ones.

---

## 4. Outputs (what each model produced)

### Nemotron 3.5 Super VL
- Changed 5 files (54 lines added, 6 removed).
- Added a new database column `ip` (required, default empty text) and an index through a migration.
- The service counts how many messages that IP sent in the last hour. If the count is 5 or more it throws `RATE_LIMIT_EXCEEDED`.
- The resolver passes the user's IP to the service.
- It said itself that two requests at the same time could slip past the limit.

### DeepSeek V4.1 Flash
- Changed 6 files (62 lines added, 8 removed).
- Added a new database column `ip_address` (optional) and an index through a migration.
- The service does the check and the save inside one database transaction with a lock, so two requests at the same time cannot slip past the limit. It throws `RATE_LIMITED` and includes a "retry after" value.
- The IP check (Zod) was placed in the existing validators file, like the rest of the project.
- The resolver passes the user's IP to the service.

Neither model changed any GraphQL operation used by the client.

---

## 5. Quality

The pass/fail results are measured. The scores are my own opinion after reading both diffs.

| Check | Nemotron | DeepSeek |
|---|---|---|
| `npm run typecheck` | Pass | Pass |
| `npm run build` | Pass | Pass |
| Logic kept in service, not resolver | Yes | Yes |
| Input validated with Zod | Yes | Yes |
| New error code added | Yes | Yes |
| Used a migration (no `synchronize`) | Yes | Yes |
| Safe when two requests arrive together | **No** | **Yes** |
| Old messages handled well | Weaker (empty IP value) | Better (empty/null) |
| Followed project file layout | Partly | Yes |
| **My score (out of 5)** | **3** | **4** |

**Problem found in both:** they use `req.ip` but the server does not have `trust proxy` set. If the app runs behind a proxy, every user could look like the same IP. Both models mentioned this risk in their own summaries. Neither ran the migration on a real database.

---

## 6. Cost and speed

I got these numbers from `opencode stats`. They are totals for each model for the day, not exact per-run numbers, but those two models were not used for anything else, so they are a close match.

| | Nemotron | DeepSeek |
|---|---|---|
| Time taken | 525 seconds (about 9 min) | **230 seconds (about 4 min)** |
| Number of steps (messages) | 24 | **13** |
| Input tokens | 91.2K | **42.8K** |
| Output tokens | 6.4K | 7.0K |
| Cost | $0 | $0 |

Both are free, so money cost is the same. The real difference is time and tokens: DeepSeek needed about half. Nemotron also made a mistake (used `&&`, which PowerShell does not support) and had to retry.

---

## 7. Context

- Both models read the files they needed (service, resolver, entity, errors file, migrations folder, and `AGENTS.md`) without any problem.
- Neither model ran out of context on this small task.
- Both followed most of the rules from `AGENTS.md`. DeepSeek followed them better (it used the validators file and added the entity index).
- I did not measure how much of each model's context window was used at the peak, only the total tokens. A bigger task, such as a refactor across many files, would test context much more.

---

## 8. Routing table

| Type of task | Suggested model | Reason |
|---|---|---|
| Normal backend feature with clear rules | DeepSeek V4.1 Flash (free) | Passed checks, followed the project style, and was faster |
| Tasks with images or screenshots | Nemotron 3.5 Super VL (free) | It is a vision model (not tested by me) |
| Security, payments, risky migrations | Stronger paid model + human review | The free models both missed the proxy issue, and one had a race condition (not tested with a paid model) |
| Simple reading or explaining code | Any free model | Not tested |

---

## 9. Limits of this test

- Only one task and one run per model, so results may change if repeated.
- Only free models were compared; no paid model was tested.
- My quality scores are personal judgement.
- Context usage was not measured per session.

**Next steps:** try 2 or 3 more tasks (a UI change, a bug fix, a refactor) and add a paid model such as Claude Sonnet if credits become available, then confirm the routing choices.

---

## Files and branches

- `exp/nemotron` branch: Nemotron's code, `docs/out-nemotron.diff`, `docs/log-nemotron.txt`
- `exp/deepseek` branch: DeepSeek's code, `docs/out-deepseek.diff`, `docs/log-deepseek.txt`, the prompt file, and this memo
