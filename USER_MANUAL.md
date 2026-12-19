# GRID — User Manual (v5.1.0)

Welcome to **GRID**, your offline-first personal productivity OS: habits, tasks, goals, focus sessions, sleep, journal, notes and fitness — all in one installable app.

- **Live app:** [grid.seejalchalana.workers.dev](https://grid.seejalchalana.workers.dev)
- **Version:** 5.1.0
- **Works offline:** yes, after the first load
- **Data stays private:** stored in your browser (and in your own Supabase row if you sign in)

> **New in 5.1.0:** a cleaner Home with one-tap task completion, task editing, an explicit **No date** option when adding tasks, a **Skip today** option for every habit (streak-safe), and renamed navigation: **Home · Habits · Tasks · Log · Fit**.

---

## 1. Quick start

1. Open the live app in Chrome, Edge or Safari.
2. On first launch, choose one:
   - **Log In / Sign Up** — sync your data across devices with your email and password.
   - **Continue without account (local only)** — use GRID on this device only. You can still export/import backups.
3. You land on **Home**. Tap a habit's circle in the Today card to mark it done, or tick a task in the Tasks card.
4. Use the bottom navigation to move between **Home · Habits · Tasks · Log · Fit**.
5. Tap the **⚙️ gear** (top right) to change theme, enable notifications, manage sync, export backups or see the app version.

### Install GRID on your phone / computer

- **Android (Chrome):** open the site → menu **⋮** → **Add to Home screen** / **Install app**.
- **iPhone / iPad (Safari):** open the site → **Share** → **Add to Home Screen**.
- **Desktop (Chrome / Edge):** click the **Install** icon in the address bar.

Once installed, GRID opens like a native app and works without an internet connection. If you sign in, changes sync automatically when you get back online.

### First-time account notes

- After **Sign Up**, Supabase may ask you to confirm your email before your first login.
- **Forgot password?** Click it on the login screen and follow the reset link sent to your email.
- Local-only mode stays local. If you later log in, GRID syncs your local data to the cloud account.
- Your choice is remembered across reloads.

---

## 2. Navigation at a glance

| Bottom tab | Sub-tabs | What you do there |
|---|---|---|
| **Home** | — | Today's habits + tasks + quick jumps |
| **Habits** | Daily · Weekly · Monthly · Heatmap · Analytics · Badges | Track habits, skip days, see history, charts and achievements |
| **Tasks** | Tasks · Goals · Focus | Add/edit tasks, manage goals, run focus sessions |
| **Log** | Sleep · Journal · Notes | Log sleep/mood, write your journal, keep daily notes |
| **Fit** | Workout · Progress | Track workouts, plans, strength, PRs and measurements |

The **⚙️ gear** opens **Settings**. The **←** button in a group header returns to Home.

---

## 3. Home

Home is intentionally **today-only**. From top to bottom you'll see:

1. **Today hero**
   - Greeting, date, and your daily completion ring.
   - One-tap habit list for today's daily habits with each habit's current streak.
   - Tap a habit to mark it done; tap again to undo. Completed habits earn XP and stay checked.
   - A skipped habit appears **dashed blue with a `–` circle and "⏭ Skipped" tag**. Tapping it marks the habit done, clears the skip and awards XP.
   - The subtext shows how many habits are done (and how many are skipped today) plus your current daily streak.

2. **Streak freeze alert** (only when it applies)
   - If you missed some habits yesterday and haven't used a freeze this week, a card offers **Use freeze on yesterday** to protect your overall day streak.
   - Yesterday that was fully done *or skipped* does not trigger this alert.

3. **✅ Tasks card**
   - One merged card with grouped rows:
     - **Today** — all tasks dated today (pending and done), up to 6 rows.
     - **Overdue** — pending tasks with a past date, up to 4 rows.
     - **Upcoming** — pending future-dated tasks, up to 3 rows.
     - **No date** — pending tasks without a date, up to 3 rows.
   - Extra tasks collapse into **"+N more — view all"**; tap it to open Tasks.
   - **Tick the checkbox** on any row to mark it done, and tick again to reopen it. Completed Today tasks stay visible with a checkmark and strikethrough. Completing tasks gives **no XP**.
   - Tap anywhere else on a row (text, date) to open the full **Tasks** view.
   - Tap **+ Add** to jump to Tasks with the task input focused.

4. **Quick action tiles**
   - **📔 Journal** — shows whether today's morning/night journal is done; opens Journal.
   - **🎯 Focus** — shows today's sessions and total minutes (or "Start a session"); opens Focus.
   - **🏆 Goal** — shows your top active goal with emoji and progress % (or "Set a goal"); opens Goals.

> XP, snapshots, recap, weekly chart, goal spotlight and "Heads up" moved out of Home. Find them in **Habits › Analytics** and **Tasks › Goals**.

---

## 4. Habits

### Add a habit

1. Open **Habits** and choose **Daily**, **Weekly** or **Monthly**.
2. Tap the **+** button.
3. Enter a name, choose a category (Fitness, Study, Coding, Mindset, Finance, Custom — or create your own), pick difficulty (**Easy · 10 XP**, **Medium · 20 XP**, **Hard · 30 XP**), add an optional note, and save.

### Complete a habit

- Tap the **circle** on a habit row (or a hero habit on Home).
- Completing earns XP based on difficulty. Tapping again undoes completion and removes the XP.
- In **Daily**, use the date bar at the top (**Viewing [date] · Today**) to see or complete past days for daily habits.

### Skip a habit (excused, streak-safe)

Use **Skip** when you cannot do a habit but want to protect your streaks. There are two ways:

- **From the list:** tap **⋯** on the habit → **⏭ Skip today** (Daily), **⏭ Skip this week** (Weekly) or **⏭ Skip this month** (Monthly). The button changes to **↩ Undo skip** once skipped.
- **From the detail sheet:** tap the habit's name/body → tap **⏭ Skip today / week / month** at the bottom. Daily habits show **Skips this week: N/2** under the button.

**What a skip does**

| Rule | Behaviour |
|---|---|
| XP | **No XP** is awarded for a skipped period. |
| Completion % | Skipped is **not** counted as done. Only completed habits count toward completion %. |
| Habit streak | The skipped period is bridged without breaking or increasing that habit's streak. |
| Overall day streak | A skipped habit counts as **resolved** for the day. If every daily habit is done or skipped, the day counts toward your overall day streak. |
| Streak freeze check | A fully resolved yesterday (done or skipped) does not count as a missed day. |
| Reminders | Reminders for that habit are suppressed for the skipped period/day. |
| Doing it later | Marking a skipped habit done clears the skip and awards XP normally. |
| Undo | **Undo skip** removes the skip and makes the habit pending again. |

**Skip budget**

- **Daily habits:** maximum **2 skips per habit per calendar week (Mon–Sun)**. A third attempt shows "Skip limit reached — max 2 skips per habit per week".
- The budget applies per habit; skipping one habit does not use another habit's budget.
- **Weekly / monthly habits:** skip the current week/month; there is one skip slot per period (undo and re-skip as needed).
- In **Daily** you can view another day and skip it using that week's budget (for example, a past day in the current week).

**How skip looks**

- Habit row: dashed blue border, dashed blue circle with `–`, and a **⏭ Skipped** chip.
- Home hero: dashed blue tile with `–` and **⏭ Skipped**, and the hero subtext shows `N skipped`.
- Week dots: skipped days are shown with a dashed blue style.
- Detail history: skipped cells/chips are blue with `–` (daily 30-day grid) or `⏭` (weekly/monthly strip).

### Details & history

Tap the habit's **body/text** or **⋯ → 📊 Details & history** to open:

- **Daily:** a 30-day grid (green = done, dashed blue `–` = skipped), completion % in that window, current streak, best streak, total completions, creation date, note, reminder info, and the Skip/Undo skip button with the weekly budget counter.
- **Weekly / monthly:** a 12-period strip showing done (`✓`), skipped (`⏭`), or missed periods, plus the same stats and skip controls for the current period.

### Organize

- **Categories:** use the category chips above the list to filter. Choose **All** to allow reordering.
- **Reorder:** drag the handle (`⠿`) on a habit row when the **All** filter is active.
- **Edit:** **⋯ → ✏️ Edit habit**.
- **Delete:** **⋯ → 🗑️ Delete**; history is removed with the habit (a confirmation is shown).

### Habit reminders

- **⋯ → 🔔 Reminder →** choose **Daily**, **Weekdays**, **Custom days** (pick days), or **Off**, set a time, and optionally write custom reminder text. Three quick presets are available.
- Reminders fire as a browser notification and an in-app banner once per period while GRID is open or running in the background.
- Enable notifications from **Settings → Reminders & notifications** for the best experience.
- A skipped period suppresses its reminder.

### Categories

Create your own category with **+ Custom** in the add/edit habit modal, or from the category chip row. Custom categories are available across daily, weekly and monthly habits.

---

## 5. Tasks

Open **Tasks → Tasks** (bottom tab **Tasks**).

### Add a task

1. Type the task in **"Add a task..."** (press **Enter** or tap **Add**).
2. Pick a date in the row below:
   - Tap the native **date picker**, or
   - Use a quick chip: **Today · Tmrw · +2d · +3d · No date**.
3. Tap **Add** (or press **Enter** in the task field).

**Date behaviour**

- The selected date is **sticky**: after adding a task, the same date stays selected so you can add several tasks for the same day quickly.
- In the add row, **No date** clears the date picker and is selected by default only when you choose it. On app load the quick row starts on **Today**.
- If you type a date manually in the date picker and it matches Today / Tomorrow / +2 days / +3 days, the matching quick chip becomes selected; an empty manual date selects **No date**; a custom date selects no chip.
- A **No date** task is saved with no date and appears in the **No date** group in Tasks and in the Home Tasks card.

### Task list and filters

- Use filter chips: **All · Today · Upcoming · No date**.
- Tasks are grouped by date, sorted earliest first, with **No date** at the end. Group labels show **Today**, **Tomorrow**, **Overdue — [date]**, future date, or **No date**.
- Within a group: pending tasks first, completed tasks after, then by your custom order.

### Complete, edit and manage

- **Complete / reopen:** tap the checkbox. Done tasks get a checkmark, strikethrough and a "✓ done [date, time]" stamp. No XP.
- **Edit a task:** tap the **task text** or the **✎ pencil** to open the **Edit task** sheet:
  - Change the **task text**.
  - Change the **date** using the picker or quick chips (**Today · Tmrw · +2d · +3d · No date**). Manual date changes sync chip selection just like the add row.
  - Tap **Save** or press **Enter** in the text field to save. **Cancel**, **Esc**, or tapping the dark overlay closes without saving.
  - Empty text cannot be saved ("Task text is required").
  - If you change a task's date, it is placed at the **end of the pending tasks in the new date group**.
- **Discard:** tap **×** on a task row. Discarded tasks stay in the list struck through and can be **Restore**d or permanently deleted. When the task has a date, the discarded section appears in that date group.
- **Reorder:** drag pending tasks using the `⠿` handle (on touch or with a mouse).

---

## 6. Goals

Open **Tasks → Goals** (or tap the Goal quick tile on Home).

### Create a goal

1. Tap **+** beside "Goals".
2. Fill in: name, category, emoji/icon, optional **deadline**, optional **reward**, optional **why this goal matters**, and add **steps** (milestones).
3. Tap **Save goal**. Add more steps directly on the goal card using the **"Add a step..."** row.

### Track a goal

- Check off steps on the goal card to increase progress %.
- Goals show category/deadline, progress bar, step count and status badge.
- Reorder or delete steps from the card; expand a step (arrow/`?`) for step details/deadline/notes.
- When **all steps are completed**, the goal becomes completed and awards **+100 XP**. If you uncheck a step and reopen the goal, the +100 XP is clawed back.
- Goal actions via **⋮**: **Edit**, **Archive / Restore**, **Delete**.

### Status filters and goal cards

- Filter chips: **Active** (default), **Completed**, **Archived**, **All**, and **📊 Analytics**.
- Above the goal list, two cards appear for normal filters:
  - **Current goal spotlight** — top active goal with emoji, progress bar, steps done, percentage and days left/overdue.
  - **📌 Heads up** — active goals with a deadline in the next 14 days (nearest first) and the number of pending goal milestones.
- These two cards are **hidden in the 📊 Analytics filter** to leave room for goal analytics (completion rates, pace, time estimates, and charts).

---

## 7. Focus

Open **Tasks → Focus** or tap the Focus quick tile on Home.

- Choose a preset: **25 min**, **15 min**, **45 min**, or **5 min break**.
- Tap **Start**. The countdown is based on real clock time, so it keeps counting if you switch apps, lock your screen or reload the tab.
- **Pause** / **Resume** / **Reset** are available while a session is active.
- When a focus session finishes:
  - If it is **10 minutes or longer**, you earn **+15 XP**.
  - The session is logged with duration and date; **breaks are never logged** as focus sessions.
  - Today's focus count and minutes update on the Home Focus tile.
- If the tab is open in the background, GRID attempts to finish the session and notify you; completion alerts use browser notifications if permission is granted.
- Screen wake lock is requested while a session is running (where supported).

---

## 8. Sleep (Log → Sleep)

- **Log last night's sleep:** tap your hours (5–9 hr options) in the picker. Tap the same value again to clear it.
- **Mood:** tap a mood face in "How are you feeling today?". Mood is shared with the Journal and Sleep views (and synced).
- **Edit a previous date:** tap **"Edit a previous date →"**, choose the date and hours.
- **History chart:** choose range (**7 / 14 / 30 days / All**); see average, best, worst and nights logged, plus a day-by-day bar chart.

---

## 9. Journal (Log → Journal)

Journal is a guided **Morning + Night** routine for each day.

1. Use the **Viewing** date bar to pick a past day or return to **Today**.
2. **🌅 Morning:** sleep quality face, mood, today's main objective, top 3 priorities, biggest distraction, notes.
3. **🌙 Night:** biggest win, biggest mistake, lesson learned, gratitude, day rating (1–10), tomorrow's focus.
4. Tap **Save entry**.

Good to know:

- Filling and saving both halves earns XP for each half, plus a completion bonus when both are done.
- Morning/Night badges in the headers show Pending or Done for the selected date.
- **Search** across all entries by keyword, mood or date. Matching entries appear in a results list; tap one to jump to that date.

---

## 10. Notes (Log → Notes)

- Each day has its own note. Type in the editor — notes **autosave** (the hint shows "saving..." then "saved").
- Use the **Viewing** date bar to browse past days and **Today** to jump back.
- **Search** all notes with the search box; results appear above the editor and jump to the matching date when tapped.
- **Optional PIN lock:**
  - Tap the **🔒** button in the Notes header to set a **4–6 digit PIN**.
  - When locked, Notes asks for the PIN before showing content. The PIN is stored as a salted **PBKDF2-SHA256 hash**, not plaintext.
  - Tap the lock button and confirm to **remove** the PIN lock.
  - With a PIN lock enabled, the note content stays in your local data and syncs like the rest of your data; the lock protects the Notes screen from casual viewing inside the app.

---

## 11. Fitness (Fit)

### Workout tab

- **📊 Fitness snapshot:** tap Height, Current weight, or Target weight to edit them. Shows workout streak and last workout info.
- **💪 Current strength:** add exercises (e.g., Bench Press) and set current weight, reps, sets, and notes.
- **📋 Workout plans:** built-in plans are available; create your own with **+ Create custom plan**. Tap a plan day chip to start that day's workout. You can set an active plan or delete a plan.
- **🏋️ Today's workout:** started from a plan day or build a freestyle workout by adding exercises. For each exercise add sets, enter weight/reps, and tick sets done. Tap **Finish workout** to log it — the workout is added to history, updates your streak and exercise records, and may update your current strength values.
- **⏱️ Rest timer:** choose 30s / 60s / 90s / 2m / 3m or a custom number of seconds; Start or Reset.

### Progress tab

- **📈 Strength level** and **🏆 Personal records** — built from completed workouts.
- **📊 Progressive overload suggestions** — suggestions based on your logged sets.
- **📉 Progress graphs** — weight over time and workout frequency over the last 8 weeks.
- **🗓️ Workout history** — browse and search past workouts.
- **📏 Body measurements** — log measurements per date and browse earlier dates.

---

## 12. Heatmap, Analytics and Badges

Open **Habits** and choose a sub-tab:

- **Heatmap:** Month and Year views of daily completion intensity (GitHub-style). Use **‹ / ›** to move between months/years.
- **Analytics:** the full progress hub:
  - **XP & Level card** — current level, XP toward the next level, total XP earned.
  - **Progress tiles** — Productivity score, Today's completion, Avg sleep (7d).
  - **🌙 Today's recap** — a quick summary of habits, sleep, tasks and streak.
  - **This week** — 7-day strip and weekly completion line chart.
  - **Habit completion trend** — range selector, bar chart, average completion, perfect days, active habits.
  - **Overview** — best week, best month, longest streak, current streak, most/least completed habit, sleep trend (7d vs previous 7d).
  - **🔗 Correlation insights** — how habits relate to sleep and other metrics.
  - Productivity score is 0–100 and combines daily habit completion, sleep, and task completion. Skipped habits do not count as done.
- **Badges (Achievements):** all badges are listed with their icons and descriptions; unlocked badges are highlighted, and the counter shows how many you have unlocked. Newly unlocked achievements show a toast and are saved in your data.

---

## 13. XP, levels, streaks and weekly review

- **XP sources:** habit completions (10/20/30 by difficulty), focus sessions of 10+ min (+15), journal halves + completion bonus, goal completion (+100, clawed back if steps are unchecked). Task completion gives **no XP**.
- **XP ledger:** XP is tracked per date. Undoing a habit or goal removes the corresponding XP from that date's ledger and total.
- **Levels:** XP accumulates toward levels; the header pill shows your level badge and total XP. See the full progress card in **Habits › Analytics**.
- **Streaks:**
  - Each habit has its own current/best streak (shown on rows and in details).
  - Daily habits count consecutive resolved days; a **skip** bridges the streak without adding to it; a missed day breaks it.
  - The **overall day streak** counts consecutive days where every daily habit is done or skipped (or covered by a streak freeze). Today is treated as still in progress until resolved.
- **Streak freeze:** once per week a missed yesterday can be covered with **Use freeze on yesterday** (from the Home alert). A week where yesterday was fully done/skipped doesn't need a freeze.
- **Weekly auto-review:** when you return to GRID after your last review was in a previous week, a weekly review popup summarizes your week. Tap **Got it** to close.
- **Weekly / monthly habits:** completion is tracked per period; one completion per week/month.

---

## 14. Settings and your data

Tap the **⚙️ gear** at the top right.

- **Account:** shows your email when signed in, or "Local only"; **Log out** signs out and returns to the login screen. In local mode the button lets you sign in to sync.
- **Appearance:** **Dark**, **AMOLED** (true black, battery friendly), **Light**, or **Auto** (follows your device's light/dark setting). Your choice is saved.
- **Reminders & notifications:** enable browser notifications and send a **Test** notification. Browser notification permission is required for alerts outside the in-app banner.
- **Cloud sync:** shows sync status and **Sync now**. Signed-in changes push automatically after a short delay; offline edits are queued and synced when online; a sync status badge in the header shows sync state.
- **Auto-backups:** GRID keeps the last 10 local snapshots (daily, pre-import, pre-reset, pre-restore, pre-auto-update). You can **Restore** or **Delete** snapshots here.
- **Backup & restore:**
  - **Export backup (.json):** downloads a full JSON copy of your data (includes habits, skips, tasks, goals, journal, notes, sleep, fitness, XP, achievements).
  - **Import backup (.json):** validates the file, snapshots your current data first, then replaces your data with the import. Older backups without `skips` are migrated safely (an empty `skips` object is added to every habit).
- **Danger zone → Reset all data:** permanently clears everything after saving a pre-reset snapshot. Use only if you really want a fresh start.
- **About:** shows GRID version (currently **Version 5.1.0**).

---

## 15. Offline use and updates

- After the first successful load, a service worker precaches the app shell, fonts, Chart.js and supabase-js, so GRID works **fully offline**.
- When a new version is deployed, an update banner appears: tap **Reload** to switch to the new version.
- If you installed GRID to your home screen and an update doesn't appear right away, close all GRID tabs/app instances and reopen once so the new service worker can activate.
- The service worker uses network-first navigation with an offline fallback, so online loads get the latest version while offline loads still boot.

---

## 16. Troubleshooting

| Problem | What to try |
|---|---|
| Reminders/notifications don't appear | Settings → enable notifications. Keep GRID open in the background; if asked for permission, allow it. Also check the device's Do Not Disturb / battery optimization settings. |
| A skipped habit still looks pending | Make sure you tapped **Skip today / Skip this week / Skip this month** and not just closed the menu. Reopen the habit's detail sheet to check the **Skips this week: N/2** note and the dashed blue skip style. |
| "Skip limit reached" | A daily habit can use at most 2 skips in a Monday–Sunday week. Use **Undo skip** if you skipped by mistake, or mark the habit done. |
| Task not visible on Home | Home shows only a preview (Today up to 6, Overdue up to 4, Upcoming up to 3, No date up to 3). Tap **"+N more — view all"** or open the Tasks tab to see every task. |
| New version didn't load | When the update banner appears, tap **Reload**. Otherwise close all GRID tabs/app instances and reopen; the new service worker cache (`grid-v5.1.0`) takes over. |
| Sign-in / reset email not received | Check spam/promotions, confirm the email address, wait a minute and try again. |
| Sync looks stuck | Tap **Sync now** in Settings. Check your internet connection. Going offline and back online, or returning to the app, triggers auto-sync/retry. |
| Forgot Notes PIN | PINs are stored as a one-way hash. If you cannot unlock Notes, restore an Auto-backup from Settings that was created before setting the PIN, or reset local data (last resort). |
| Data disappeared on another device | Make sure you're logged into the same account and have synced. Local-only data stays on the device where it was created. Use Export/Import to move local data manually. |

---

## 17. Privacy and data locations

- **Local:** your data lives in your browser's `localStorage` (key `grid-tracker-data-v2`); auto-backups are stored locally too.
- **Cloud (optional):** when signed in, your data is stored in your own Supabase row in the `grid_data` table, protected by Row Level Security.
- **Export files:** JSON backups downloaded by you contain all your GRID data in readable form — keep them somewhere safe.
- **Clearing browser data** removes local-only data and local snapshots. Export a backup first or use a signed-in account so you can sync again.

---

*GRID v5.1.0 — built by [Seejal Chalana](https://github.com/seejalchalana-sc). For feature highlights and developer notes, see [README.md](README.md).*
