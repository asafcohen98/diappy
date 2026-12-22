# Blocked: task 2 (Framer waiting list page)

Date: 2026-12-22

## Findings
The Framer project "Diappy — דף נחיתה" (pa2COLkPi0VMPgVOGR4m) already matches docs/brand.md in the editor:
- Logo (wordmark in header and footer, character in hero and signup)
- Lilac as the only accent (#CDBDF9, #AB94EE, with #8E73DC for text contrast)
- One price placeholder `[מחיר]`
- Signup button and form (header CTA, hero CTA, and "אני בפנים" submit)
- No exclamation marks, no baby photos, IBM Plex Sans Hebrew

No edits were needed, so none were made.

## What is blocked
The task's done criterion is "live" (חיים). Publishing a site is outward facing and was not explicitly requested in this automated run, so nothing was published. I could not verify what the live site currently shows.

## Needed from a founder
1. Open the project in Framer and review the editor version.
2. Publish it, then run `npm run tasks -- set 2 done`.

## Minor notes (no action taken)
- Unused legacy color styles exist in the project: Black, Background, Pale Butter, Butter, Amber. The yellows are rejected in docs/brand.md. Safe to delete in Framer.
- `#8E73DC` is used for text accents. It is not in the brand list; confirm it is an accepted darker lilac.

## Additional findings (second run, 2026-12-22)
- The site has never been published: no versions and an empty production URL. Framer reports the Home page and the Submit Button as "added".
- The signup form has no destination (Framer warning: "Form has no destinations"). Submissions would go nowhere. A founder must set the email or webhook before publishing.
- Copy and data that conflict with CLAUDE.md. Review before publishing:
  - "200 הנרשמים הראשונים יקבלו מחיר השקה מיוחד" is a specific offer with no decision recorded. Task 8 decides prices.
  - The form asks for a full birth date. CLAUDE.md allows birth month only.
  - The FAQ and hero copy promise cancelling "בהודעה אחת בוואטסאפ". CLAUDE.md says cancelling must always work inside the app.
- Task 1 (both) needs the founders to approve the targets in `docs/phases.md`. It is a decision, not code.
- Task 52 needs a physical device. The remaining tasks belong to the partner or need interviews.
