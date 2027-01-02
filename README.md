# BioLab Mobile — Failed-Run Walkthrough

A mobile prototype built with **Expo** and **React Native** for the BioLab.run task. It walks through a failed lab run using mock data and makes sure the app still works calmly when notifications are refused on first launch.

## Task Details

- **Problem number:** `SWE-MOB-06-05` (about 4 hours · Seat starts February 2027)
- **Start here:** https://biolab.run/apps/mobile
- **Reference:** https://developer.android.com/develop/ui/views/notifications/notification-permission
- **Problem statement:**
  Build the failed-run walkthrough described on the BioLab mobile page: **read the alert → open the run → check the affected sample**. Use made-up data, make sure the app holds up when notifications are refused on first launch, write down the exact words the user sees, and include at least four automated tests.

---

## Screen Recording (Hard Case: Notifications Refused)

[![Watch the hard-case walkthrough on YouTube](https://img.youtube.com/vi/7tlTzxOIHAg/hqdefault.jpg)](https://youtube.com/shorts/7tlTzxOIHAg)

Watch on YouTube: https://youtube.com/shorts/7tlTzxOIHAg

---

## State Flow Diagram

![BioLab SWE-MOB-06-05 Screen State Flow Diagram](./Biolab-SWE-MOB-06-05-Screen_State_Flow_Diagram.png)

---

## What the App Does

1. **App opens on the Alerts tab** and checks notification permission once on first launch.
2. **10 seconds after launch**, a mock backend event publishes a failed run (`R-0139`, *Somatic tumour-only*) where sample `TUM-139` stopped at **Mark duplicates**.
   - If notifications are **allowed**, the phone shows a system notification. Tapping it opens **Run Detail** (`R-0139`).
   - If notifications are **refused or undetermined**, no system banner is sent, a small red dot appears on the **Settings** gear icon, and the alert **still shows up inside the Alerts feed** so nothing is lost.
3. **Read the alert** in the Alerts feed (supports `All` / `Unread` and category filters). Tapping it marks it as read and opens **Run Detail**.
4. **Open the run (`R-0139`)** to see sample counts, pipeline steps, and the **Needs review** card for `Sample TUM-139`.
5. **Check the affected sample (`TUM-139`)** to see the failure notice, error code (`ERR_DUP_MEM`), and the step-by-step pipeline timeline.

The app also includes:
- **Runs tab:** List of runs (`R-0141`, `R-0138`, `R-0137`, plus `R-0139` after the mock failure fires).
- **Loads tab:** Light-themed sequencing loads (`SR-0005`, `SR-0006`) with progress bars and credit info.
- **Settings screen:** Shows current notification permission status with a **Turn on** or **Open Settings** button, and refreshes automatically when you come back to the app.

---

## Automated Tests

Tests are written with **Jest** (`jest-expo`) and **React Native Testing Library** in `src/notifications/MockRunScenario.test.tsx`.

Run them with:

```bash
npm test
```

Included tests (5 total):
1. Publishes the in-app run alert when first-launch notification permission is denied (checks exact text, confirms no system notification is scheduled, and confirms permission is only requested once).
2. Schedules a system notification with the right payload when permission is already granted.
3. Dismissing the notification-off indicator dot leaves permission denied.
4. Refreshes notification permission automatically when the app returns to the foreground (`active`).
5. Cancels the 10-second delayed failure alert if the provider unmounts early.

---

## How to Run the Project

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npx expo start
   ```

   > **Note:** On Expo Go, tapping a notification crashed the app during testing, so I switched to an Expo **development build** for testing notifications on a real device.

3. **Build the Android APK (production profile)**

   ```bash
   npx eas-cli@latest build --platform android --profile production
   ```

4. **Type-check**

   ```bash
   npx tsc --noEmit
   ```

---

## One Choice I Was Unsure About

I wasn't sure whether to ask for notification permission right on first launch or wait until the user opens Settings. Asking on launch makes it easier to demonstrate the hard case (refusing immediately), while keeping the small red dot on the Settings icon avoids spamming the user with a loud banner inside the Alerts feed.

---

## Project Structure

```text
src/
├── app/                     # Expo Router screens (tabs, run/load/sample detail, settings)
│   ├── (tabs)/              # Alerts, Runs, and Loads tabs
│   ├── runs/[runId].tsx
│   ├── loads/[loadId].tsx
│   ├── samples/[sampleId].tsx
│   └── settings.tsx
├── components/              # Screen views and shared UI components
│   ├── alerts/
│   ├── load/
│   ├── run/
│   └── ui/
├── data/                    # Mock runs, loads, alerts, samples, and mock backend
├── navigation/              # Alert payload → route helper
├── notifications/           # MockRunScenario provider, alert copy, and Jest tests
└── theme/                   # Color palettes, spacing, radii, and motion tokens
```
