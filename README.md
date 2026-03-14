# Rugby Match Evaluator (PWA)

Progressive Web App (Next.js + React) that replicas the rugby evaluation sheet to log match statistics with timers, logs, and exports.

## Tech Stack
- Next.js 14 (App Router) + React 18
- TypeScript, TailwindCSS, Zustand for state
- `next-pwa` for installable/offline support

## Getting Started
```bash
npm install
npm run dev
```

The app exposes:
- `/` marketing/overview page
- `/matches` list with mock data
- `/matches/[matchId]` live logging workspace with timer and stat tables
- `/teams` overview of groups with default period length metadata
- `/admin` super-admin workspace to create groups, teams, and assign coaches/managers

## Architecture Notes
- `lib/data/stat-definitions.ts` centralizes all table/field metadata derived from the provided sheet.
- `lib/stores/match-store.ts` holds the local timer/log state (periods, logs, field totals).
- Components under `components/match` render reusable controls (timer, tables, fields).
- PWA configuration lives in `next.config.mjs` plus `public/manifest.json` and icons.
- Performance hints:
  - FirebaseUI CSS/JS only load on `/login`, keeping the main dashboard bundle smaller.
  - `lib/stores/matches-cache.ts` caches the Firestore matches subscription so navigating back to `/matches` reuses existing data instantly.
  - Match stat sections/rows are memoized to minimize re-rendering when timers/logs update.

## Environment Variables
Create `.env.local` based on `.env.example` with your Firebase web app config:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

Optional server-side exports (Sheets/Firebase Admin) live in the same file but **must not** be prefixed with `NEXT_PUBLIC_`.

### Google Auth Setup
1. In Firebase Console → Authentication enable the Google provider and add your support email.
2. Add `http://localhost:3000` and your Vercel domain to the authorized domains list.
3. The login page uses [FirebaseUI](https://firebase.google.com/docs/auth/web/firebaseui), so any additional providers you enable there will automatically appear without code changes.
4. Deploy with the same `.env` values hosted in Vercel project settings so client and server configs stay in sync.

### Firestore Collections
- `users` — created on first login; contains `role` used to gate SUPER_ADMIN access.
- `groups` — `{ name, defaultPeriodMinutes, coaches[], managers[] }`.
- `teams` — `{ name, groupId, coaches[], managers[] }`.
- `matches/{matchId}/logs` — each stat tap persists `{ fieldId, fieldLabel, delta, resultingValue, period, timestampMs }`.

### Firestore Rules (iteration 2)
During development you can use:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Each authenticated user now creates/updates their document under `users/{uid}` with a default `role = "COACH"`. You can change roles manually in Firestore for now.

## Next Iterations
1. Gate routes with real Firebase Auth roles (SUPER_ADMIN/COACH/MANAGER) and enforce Firestore security rules.
2. Persist match logs offline (IndexedDB) and sync when online.
3. Implement Excel/Google Sheets export via API routes or Firebase Functions.
4. Add admin flows to manage groups/teams dynamically instead of the current hardcoded select options.
