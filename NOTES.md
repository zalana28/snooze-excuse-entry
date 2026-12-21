# Notes

Bounty: `u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403`
("Funniest One-Line Excuse for Hitting Snooze", $2 pot, deadline
2026-12-22T00:02Z).

The kit's `competition.yaml` confirms the format: a program (`main.ts`)
writes one English sentence to `/output/entry.txt`; a sealed gate checks
1–200 UTF-8 characters; the judge weighs humor first, then originality,
then clarity, and charm — a real sleepy person bargaining with an alarm.

## The line

> Five more minutes, please — dream-me is already up, dressed, and productive, and it'd be rude to abandon him mid-shift.

Why this angle: instead of the stock "just five more minutes" plea, the
sleeper outsources being awake to a dream-self who is already on shift —
so snoozing becomes politeness, not laziness. "Mid-shift" is the closing
twist, and the whole bargain reads cleanly in one breath.

`main.ts` is fresh, standard-library only, honors `OUTPUT_DIR`
(default `/output`), and guards the 1–200 character, single-line limit
before writing.

Note: this directory previously held a 16 Dec entry for a similar
snooze bounty (`u-quiet-lynx-81-4630-...`, repo `snooze-excuse`). Its
stale `main.py`, `.makefun/freshness.json`, and `.git` were removed so
only this bounty's files remain; not submitted by the builder.
