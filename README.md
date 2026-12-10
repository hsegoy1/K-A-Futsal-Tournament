# K&A Futsal Tournament — Live Manager (v3)

Real-time 5-team single round-robin & Page Playoff futsal tournament app hosted on **GitHub Pages** and synced live via your existing **Firebase Firestore** (`office-fpl-league`).

## What's Included in v3
- **Mobile-First Pitch-Side Live Console**: side-by-side scoreboard and dual-team `⚽ GOAL` / `🎯 Pen` / `😬 OG` / `🟨🟥` controls fit on a single phone screen with zero scrolling between teams, plus `-`/`+` half-duration and minute steppers and anti-zoom touch ergonomics.
- **Granular Match Reset Control**: Super Admin can reset any live or completed match back to `0-0 Upcoming` directly from the Live Console or Scores tab, and can optionally grant the **Reset Live / Finished Match** permission to trusted sub-admins.
- **Super Admin Team & Squad Locking**: Lock or unlock individual teams—or lock/unlock all 5 squads in one tap—so rosters freeze before kickoff while Super Admin retains full override control.
- **Exact K&A Futsal Team Structure**: Team Name, Captain, Team Manager, Contact Number, and numbered Player Details (`S. No. 1–9`).
- **Zero-Clutter Cleanup**: Super Admin → **🏁 End & Backup → End Tournament & Wipe Firebase** downloads a final JSON archive and permanently deletes `tournaments/five_team_v1` from Firestore.
