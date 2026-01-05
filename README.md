# React Native TP Solutions Hub

A consolidated Expo (SDK 54) project showcasing solutions for TP4 through TP8. Each TP lives behind a dedicated navigator and demonstrates navigation, global state, persistence, and Firebase integration patterns.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Run Metro**
   ```bash
   npx expo start --clear
   ```
3. Scan the QR code with Expo Go or launch on web/Android/iOS from the CLI prompts.

## Navigation Map

- **Main Menu** → entry point with buttons for every TP module.
- **TP4** (Stack + Tabs) → Home, Details (stack push), Settings (tab with theme switch).
- **TP5** (Stack + Drawer) → Email/password login via `AuthContext`, profile drawer once authenticated.
- **TP6** (Stack) → Redux Toolkit todo list with shared state and detail screen.
- **TP7** (Stack) → Remote fetch vs. offline cache using REST + SQLite.
- **TP8** (Stack) → Firebase email/password auth, Firestore-backed tasks, theme toggle.

## Key Implementation Notes

### TP4 – Navigation Basics
- Combines bottom tabs (`Home`, `Settings`) with a stack-hosted `Details` screen.
- Theme switch calls the shared `ThemeContext`.

### TP5 – Drawer + AuthContext
- `AuthContext` wraps a mock credential check (`student` / `password123`).
- Drawer unlocked only after successful login (stack guards the login screen).

### TP6 – Redux Shared State
- `store/todosSlice.js` uses RTK with `addTask`, `toggleTask`, and `updateTask` reducers.
- `TodoListScreen` long-press toggles a task via Redux; tap opens details.

### TP7 – Remote & Offline Tasks
- `services/api.js` fetches sample todos from JSONPlaceholder.
- `services/database.js` uses `expo-sqlite` `openDatabaseSync` and WebSQL-style transactions.
- Remote fetch success upserts records; failures fall back to cached SQLite tasks.

### TP8 – Firebase Integration
- Config values live in `app.json → expo.extra` (no env files required).
- `services/firebase.js` boots Firebase, sets up AsyncStorage-backed persistence, and exposes Firestore helpers.
- Google sign-in is intentionally disabled; UI text explains the rationale.

## Firebase Setup Checklist

1. Create a Firebase project and enable **Email/Password** auth + **Firestore**.
2. Add a Web app to obtain config keys and copy them into `app.json → expo.extra`:
   ```json
   {
     "expo": {
       "extra": {
         "firebaseApiKey": "...",
         "firebaseAuthDomain": "...",
         "firebaseProjectId": "...",
         "firebaseStorageBucket": "...",
         "firebaseMessagingSenderId": "...",
         "firebaseAppId": "..."
       }
     }
   }
   ```
3. Restart Expo after editing `app.json` so the new credentials load.

## Troubleshooting

| Issue | Fix |
| ----- | --- |
| **Worklets mismatch (0.7.x vs 0.5.x)** | Project pins `react-native-worklets` to `0.5.1` via `package.json → overrides`. Ensure `npm install` was run after pulling changes. |
| **`SQLite.openDatabase` undefined** | Use the committed `services/database.js` which imports `openDatabaseSync` from `expo-sqlite`. This API preserves `transaction`/`executeSql` support on SDK 54. |
| **Firebase Auth persistence warning** | Already handled by initializing auth with `getReactNativePersistence(AsyncStorage)`. No further action needed once dependencies are installed. |
| **Stale Metro cache / native module mismatch** | Stop Metro and rerun `npx expo start --clear` to rebuild bundles with fresh caches. |

## Project Structure (excerpt)

```
App.js
app.json
components/
context/
navigation/
services/
  api.js
  database.js
  firebase.js
store/
  store.js
  todosSlice.js
screens/
  MainMenuScreen.js
  TP4/
  TP5/
  TP6/
  TP7/
  TP8/
```

---
Built as a teaching aid—feel free to adapt individual TP modules as standalone references for navigation, state management, persistence, or Firebase patterns in future coursework.
