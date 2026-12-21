---
name: next-task
description: Pick and carry out the next Diappy task. Use when asked what to do now, what is next, or to work on a task by number.
---

1. Run `npm run tasks`. If a number was given, use it. Otherwise suggest up to three tasks that can start now: overdue first, then critical, then earliest due. Say who owns each.
2. Read `tasks/NNN.md` and the files it points to. If it waits for unfinished tasks, say which.
3. Split the work: what you can do in this repo, and what only a founder can do, such as a call, a payment or a signature. Do your part.
4. Set it to `doing` when work starts. Set it to `done` only when its "גמור כש" line is really true. If a founder still has to act, leave it `doing` and list exactly what is left.
5. If the work settled something, update `docs/decisions.md`. Run `npm run tasks -- check`.
