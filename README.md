# K&A Futsal Tournament — Live Manager

Real-time 5-team single round-robin & Page Playoff futsal tournament app hosted on **GitHub Pages** and synced live via your existing **Firebase Firestore** (`office-fpl-league`).

## Features
- **Exact K&A Futsal Team Structure**: Team Information (Team Name, Captain, Team Manager, Contact Number) + numbered **Player Details (S. No. 1–9, Player Name)** with one-click save.
- **Live Real-Time Sync (`onSnapshot`)**: updates standings, Golden Boot, Playmaker, and Playoff Bracket across everyone's phones in real time.
- **Pitch-Side Live Match Console**: configurable half duration, running synced match clock, one-tap Goal / Penalty / Own Goal / Assist / Card logging, and Playoff Penalty Shootouts.
- **Flexible Group-Stage Schedule Generator**: pick any number of group-stage days, exact dates, and games per day (summing to 10) — automatically generates zero-back-to-back balanced fixtures.
- **Super Admin & Granular Sub-Admins**: Super Admin (`admin` / `Password@1`) can assign sub-admins (Team Captains, Match Officials, Co-Organizers) with individual permission checkboxes.
- **Zero-Clutter Cleanup**: Super Admin → **🏁 End & Backup → End Tournament & Wipe Firebase** downloads a final backup and permanently deletes `tournaments/five_team_v1` from Firestore before you delete the GitHub repo.

## Quick Setup
1. Create a new public GitHub repo and drag-and-drop all files from this ZIP into the repo root.
2. Copy your Firebase config values from `K-A-FPL/public/firebase-config.js` into `firebase-config.js` (keeping `TOURNAMENT_COLLECTION` and `TOURNAMENT_DOC_ID`).
3. Add the `match /tournaments/{docId}` block from `firestore-rules-snippet.txt` to your Firebase Console Firestore Rules and publish.
4. In GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
