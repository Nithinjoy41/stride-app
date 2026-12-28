# STRIDE — Local Rehab & Football Training App

A local-only fitness & rehab app tailored for **anterior pelvic tilt (APT)**, **hip mobility/stability**, **groin & hamstring pain management**, and **pain-aware football drills**. Both the **local web app** and the **Android APK (Capacitor)** connect to the **same local Node + SQLite backend**.

## Structure

- `backend/` — Express 5 + built-in `node:sqlite` REST API (`http://0.0.0.0:4000`). Data stays 100% local in `backend/data/stride.db`.
- `app/` — React + TypeScript + Tailwind + Vite + Capacitor frontend (`http://localhost:5173` on web, `android/` project for APK).

## Quick Start (Web + Shared Backend)

Run `.\start-all.ps1` from PowerShell, or start each in its own terminal:

```powershell
# Terminal 1 — Shared Backend
cd backend
npm start

# Terminal 2 — Web App
cd app
npm run dev
```

Open `http://localhost:5173`.

## Using on Android Phone (Same Wi-Fi)

1. Start the backend (`cd backend; npm start`). Note the printed `Network: http://<YOUR-PC-IP>:4000` URL.
2. In the app's **Settings** tab on your phone, paste `http://<YOUR-PC-IP>:4000` and tap **Test & Save**.
3. If using the Android Emulator, use `http://10.0.2.2:4000`.

## Building the Android APK

This machine does not have the Android SDK installed yet, so the Capacitor Android project is pre-generated and synced in `app/android/`. To compile an installable `.apk`:

1. Install **Android Studio** (includes Android SDK & JDK 17/21).
2. Run:
   ```powershell
   cd app
   npm run cap:sync
   npm run cap:open
   ```
3. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)** (or run `.\gradlew assembleDebug` inside `app/android`).
4. The APK is output to `app/android/app/build/outputs/apk/debug/app-debug.apk`.
