# React Native TP Solutions Hub

Expo project gathering **all TP4 → TP8** demos in one place (navigation, auth, Redux, SQLite, Firebase).

## TP Modules
- **TP4** – Stack + tabs demo: Home/Settings + Details push, theme toggle via context.
- **TP5** – Drawer behind login: simple AuthContext guards profile drawer.
- **TP6** – Shared todos with Redux Toolkit across list + detail screens.
- **TP7** – Remote fetch with SQLite offline cache fallback.
- **TP8** – Firebase email/password auth with Firestore task sync (Google disabled).

## Run it
```bash
npm install
npx expo start --clear
```
Launch with Expo Go or your preferred simulator.

## Firebase
Drop your Firebase web config into `app.json → expo.extra` (email/password auth only).

That’s it—open the app, tap any TP, and explore the implementations.
