# AGENTS.md — Decider

Wheel / coin / dice / finger-chooser web app (PWA, Capacitor Android, Tauri desktop). Public, discontinued 2026-12-11.

## Before you touch anything

- **Read the project record `F:/work/projects/decider.md` first.** The record gate on this machine
  refuses any read or edit inside a repo until its record has been read this session.
- **Then read this file and [`README.md`](README.md).** The docs gate refuses calls into this repo
  until both are read with `read_file` this session.

## Code intelligence — App tree (`F:/App Projects/*`)

- **CodeGraph first, Gortex second.** Start with
  `mcp__codegraph__codegraph_explore(query=…, projectPath="decider")`; it returns verbatim source,
  callers and covering tests and lifts the shell block for that repo for ~8 minutes — batch reads
  inside that window. Gortex handles impact and edit checks.
- The hook blocks grep/read/patch of source files in this repo until that explore has run; docs,
  config values and asset lists stay plain reads.

## Facts for this repo

- Earlier notes said to edit `www/` only (the rest was build scaffold) — check before touching a
  root file.
- CI (`.github/`) was removed on 2026-12-11; `android/` and `src-tauri/` are the shells.

Verify: `gh repo view pham-noah/decider --json pushedAt,visibility` and run the app from the repo.
