# Issue tracker: `tasks/`

Work lives in `tasks/NNN.md`. Do not use `.scratch/` or GitHub Issues.

- **Fields**: `id`, `title` (Hebrew), `status` (todo, doing, blocked, done), `owner` (asaf, partner, both), `area`, `phase`, `priority`, `start`, `due`, `depends`. Copy an existing file.
- **Done** is the `**גמור כש:**` line. Every task needs one that can be checked.
- **Publish to the issue tracker**: create the next free number, one file per ticket. Blocking edges go in `depends`. A spec is the body of the task it belongs to.
- **Fetch a ticket**: read `tasks/NNN.md`.
- **Change status**: `npm run tasks -- set <id> <status>`. **Validate**: `npm run tasks -- check`.
- **Comments**: append under `## Comments` in the task.
- **Wayfinding**: the map is a task whose body lists its children. A child is unblocked when everything in its `depends` is done; claim it by setting `doing`, and put the answer under `## Answer` before `done`.
