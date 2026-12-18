# GRID — Personal Productivity OS

**GRID** is a full-featured habit, task, goal, focus, sleep, journal, notes and fitness tracker — built as a single-page Progressive Web App (PWA) with cloud sync, so the same data follows you across your phone and laptop. It works fully offline and installs to your home screen like a native app.

🔗 **Live app:** [grid.seejalchalana.workers.dev](https://grid.seejalchalana.workers.dev)
📦 **Repo:** [github.com/seejalchalana-sc/GRID](https://github.com/seejalchalana-sc/GRID)

---

## What it does

- **Today-first Home** — greeting, daily habit completion ring, one-tap habit checklist with streaks, and quick jumps to Tasks, Journal and Focus.
- **Habits** — daily / weekly / monthly habits with categories (Fitness, Study, Coding, Mindset, Finance, Custom), difficulty-based XP rewards, drag-to-reorder, tap to view **details & history** (30-day grid, current/best streak, notes), and a `⋯` menu to edit, set reminders, or delete.
- **Goals** — step-based goals with milestones, deadlines, progress analytics and +100 XP on completion (clawed back if a milestone is unchecked).
- **Tasks** — date scheduling, Overdue / Today / Upcoming groups, discard & restore.
- **Focus timer** — 25/15/45 min focus and 5 min break presets. Runs on real timestamps, so it keeps counting while you switch apps, close the tab or reload. Sessions survive reloads, breaks are never logged as focus sessions, and screen wake lock is requested while running.
- **Habit reminders (v1)** — per-habit time, daily/weekdays/custom days and custom text. Fires a browser notification + in-app banner once per day while GRID is open in the background (enable notifications in Settings).
- **Journal** — guided 2-step daily journal (morning + night) with XP for each half and a completion bonus. Sleep quality, mood and day rating. Search across all entries.
- **Unified mood tracker** — one mood store shared by Journal and Sleep tabs (legacy journal moods are migrated automatically).
- **Notes** — per-day notes with a date navigator (past days) and full-text search across all notes. Optional PIN lock hashed with PBKDF2-SHA256 (WebCrypto), with automatic migration of old plaintext PINs.
- **Sleep tracker** — 5–9 hr picker, 7/14/30-day or all-time charts, editable past entries, average/best/worst stats.
- **Fitness** — workout plans, today's workout, rest timer, exercise progress, strength level, PRs, measurements, weight/frequency graphs.
- **XP, levels, streaks & badges** — XP ledger per date (fixed journal & goal XP), streak freezes, GitHub-style heatmap (month + year), analytics, weekly auto-review.
- **Reliable cloud sync (Supabase)** — dirty-flag tracking, debounced push-before-pull so offline edits are never overwritten, error handling with exponential-backoff retry, auto-sync on `online` and on returning to the app, and a sync status badge.
- **Auth that handles real life** — email/password log in & sign up, **Forgot password** reset flow, first-login email confirmation messaging, and a **local-only mode** that remembers your choice across reloads.
- **Auto-backups** — the last 10 local snapshots are kept automatically (also before import, reset and restore) and can be restored from Settings in one tap.
- **Backup & restore** — JSON export/import and full reset.
- **Themes** — Dark, AMOLED (true black), Light, and Auto (follows system).
- **Self-hosted assets** — Chart.js, supabase-js and fonts (Inter, Space Grotesk) are bundled locally, so the app boots offline and doesn't depend on CDNs.
- **Installable PWA** — service worker precaches the full app shell, network-first for navigation, offline fallback, app shortcuts (Habits / Tasks / Journal) and a safe "new version ready → Reload" update prompt.
- **Midnight rollover** — if the app stays open past midnight, the date and all views refresh automatically.

## Tech stack

- Vanilla **HTML / CSS / JavaScript** — no framework, no build step
- **Chart.js 4.4.0** (self-hosted) for charts
- **supabase-js 2.x** (self-hosted) — Auth + Postgres for cross-device sync
- **Cloudflare Workers** — static hosting & deployment
- PWA: custom manifest + service worker for offline support and installability

## Local development

No build step needed. Serve the folder with any static server:

```bash
python -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`. Note: service workers require `localhost` or HTTPS.

Deploying: pushing to the connected Cloudflare Workers project (or uploading the repo folder) publishes the update. When you ship a new version, bump `CACHE_VERSION` in `service-worker.js` (and `APP_VERSION` in `index.html`) so installed clients get the update prompt.

## Data & privacy

- Data lives in your browser's `localStorage` and, when signed in, in your personal Supabase row protected by Row Level Security.
- "Continue without account" keeps everything local to the device.
- Auto-backups stay on-device in `localStorage`.

## Status

Actively developed. See `index.html` (`APP_VERSION`) for the current version. Planned next: server-side snapshots, Web Push reminders, modularizing the single-file JS, broader icon polish, desktop layout and automated tests.

---

*Built by [Seejal Chalana](https://github.com/seejalchalana-sc) — BTech CSE (Cybersecurity), CGC University.*
