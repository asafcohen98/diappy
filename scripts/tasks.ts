/** npm run tasks                 what can start now
 *  npm run tasks -- all          every task
 *  npm run tasks -- phase 1      one phase
 *  npm run tasks -- set 4 doing  todo | doing | blocked | done
 *  npm run tasks -- check        validate the files */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const dir = new URL("../tasks/", import.meta.url);
const STATUSES = ["todo", "doing", "blocked", "done"];
type Task = {
  file: string;
  id: number;
  title: string;
  status: string;
  owner: string;
  area: string;
  phase: number;
  priority: string;
  start: string;
  due: string;
  depends: number[];
};

function load(): Task[] {
  return readdirSync(dir)
    .filter((f) => /^\d{3}\.md$/.test(f))
    .sort()
    .map((file) => {
      const text = readFileSync(new URL(file, dir), "utf8");
      const head = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? "";
      const get = (k: string) => new RegExp(`^${k}: *(.*)$`, "m").exec(head)?.[1]?.trim() ?? "";
      return {
        file,
        id: +get("id"),
        title: get("title"),
        status: get("status"),
        owner: get("owner"),
        area: get("area"),
        phase: +get("phase"),
        priority: get("priority"),
        start: get("start"),
        due: get("due"),
        depends: get("depends")
          .replace(/[[\]]/g, "")
          .split(",")
          .filter((x) => x.trim())
          .map(Number),
      };
    });
}
const tasks = load();
const byId = new Map(tasks.map((t) => [t.id, t]));
const open = (t: Task) => t.depends.filter((d) => byId.get(d)?.status !== "done");
const show = (list: Task[]) => {
  for (const t of list)
    console.log(
      `${String(t.id).padStart(3)}  ${t.due}  ${t.status.padEnd(7)}  ${t.owner.padEnd(7)}  ${t.title}${open(t).length && t.status !== "done" ? `  (waits for ${open(t).join(", ")})` : ""}`,
    );
  console.log(`\n${list.length} shown, ${tasks.filter((t) => t.status === "done").length} of ${tasks.length} done`);
};

const [cmd = "next", a, b] = process.argv.slice(2);
if (cmd === "next")
  show(tasks.filter((t) => t.status !== "done" && open(t).length === 0).sort((x, y) => x.due.localeCompare(y.due)));
else if (cmd === "all") show(tasks);
else if (cmd === "phase") show(tasks.filter((t) => t.phase === Number(a)));
else if (cmd === "set") {
  const t = byId.get(Number(a));
  if (!t || !b || !STATUSES.includes(b)) {
    console.error(`Usage: npm run tasks -- set <id> <${STATUSES.join("|")}>`);
    process.exit(1);
  }
  if (b === "done" && open(t).length) {
    console.error(`Task ${t.id} still waits for ${open(t).join(", ")}`);
    process.exit(1);
  }
  const url = new URL(t.file, dir);
  writeFileSync(url, readFileSync(url, "utf8").replace(/^status: .*$/m, `status: ${b}`));
  console.log(`${t.id} is now ${b}`);
} else if (cmd === "check") {
  const bad = tasks.flatMap((t) => [
    ...t.depends.filter((d) => !byId.has(d)).map((d) => `${t.file}: no task ${d}`),
    ...t.depends.filter((d) => (byId.get(d)?.due ?? "") > t.due).map((d) => `${t.file}: due before task ${d}`),
    ...(STATUSES.includes(t.status) ? [] : [`${t.file}: status ${t.status}`]),
  ]);
  console.log(bad.join("\n") || `${tasks.length} tasks are consistent`);
  if (bad.length) process.exit(1);
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
