# 06 BUILD STEPS

Do ONE step, check "Done when", commit, push, report. Then wait.
Termux note: if `npm` is slow, that is normal. Never delete `package-lock.json`.

## Step 1. Create the project and install packages
1. Run the commands in `04-TECH.md` ("Create the project").
2. Replace `app.json` with the ready-made one.
3. Copy `App.js` and the whole `src/` folder from the files given. Delete the template's old `App.js` content (replace it).
**Done when:** `npx expo config --type public` prints without errors.

## Step 2. Git and the GitHub build
1. Create a GitHub repo, `git init`, add the remote.
2. Create `.github/workflows/build-apk.yml` from `build-apk.yml`.
3. Add a `.gitignore` containing: `node_modules/`, `android/`, `ios/`, `.expo/`.
4. Commit everything including `package-lock.json`, push to `main`.
**Done when:** GitHub, Actions tab, shows the "Build APK" run. (It will fail until Step 8 because screens are missing. That is expected.)

## Step 3. Check theme and logic
1. Copy `src/theme.js` and `src/logic.js` exactly as given.
2. Run `node` against logic: create `/tmp/t.mjs` that imports a copy of logic.js and prints `computeBudget` for the worked example in `05-LOGIC.md`.
**Done when:** it prints leftToday 166 and remaining 5101.

## Step 4. Copy the base components
Copy every file in `src/components/` exactly as given (including Sheet, TabBar, AddSheet, Glass, Background). Do not change them.
**Done when:** files exist, no edits made.

## Step 5. Copy store and reminders
Copy `src/store.js` and `src/reminders.js` exactly.
**Done when:** files exist.

## Step 6. Home screen
Copy `src/screens/HomeScreen.js` exactly.
**Done when:** file exists.

## Step 7. Stubs
Create these files, each using the stub pattern in `src/screens/_stub.example.js`:
`ActivityScreen.js`, `PlansScreen.js`, `InsightsScreen.js` (title text only). For `SettingsSheet.js` and `SetupSheet.js` export a default function that returns `null` for now.
**Done when:** `App.js` imports resolve with no missing files.

## Step 8. First APK
Push to `main`. Wait for the GitHub run. Download `paise-apk`, install `paise.apk`.
**Done when:** the app opens, shows the violet-white background, the glass tab bar with 4 tabs and the black + button, and the Home ring. Tapping + opens the Add sheet and saving an expense changes the Home number. If the tab bar looks like a flat white box, report it (blur may not be working) and stop.

## Step 9. SetupSheet
Build per `03-SCREENS.md` section 7. Replace the stub.
**Done when:** a fresh install asks for salary and day, then opens Home with real numbers.

## Step 10. ActivityScreen
Build per section 3.
**Done when:** added entries appear grouped by day, long-press deletes with a confirm.

## Step 11. PlansScreen, Bills tab + BillSheet
Build per section 4 (Bills only; Goals shows "Coming next" text for now).
**Done when:** adding an EMI makes Home "Coming up" show it and lowers "Safe to spend today". Marking it paid shows "Paid · next ...".

## Step 12. Goals tab, GoalSheet, AmountSheet
Finish section 4.
**Done when:** a goal ring fills when you add money.

## Step 13. InsightsScreen
Build per section 5.
**Done when:** donut and bars match the expenses you added.

## Step 14. SettingsSheet
Build per section 6.
**Done when:** changing salary changes Home instantly; Light/Dark switches the whole app; Export CSV opens the share sheet; Reset clears everything.

## Step 15. Polish pass (checklist only, no new features)
- Every tappable thing uses `PressScale`.
- No raw colours or numbers outside `theme.js` (search the code for `#` and `rgba(`).
- Dark mode looks right on every screen.
- Tab bar does not cover the last item of any list.
- Empty states exist on Home, Activity, Plans, Insights.
**Done when:** all five boxes are true.

## Step 16. Release
`git tag v1.0.0 && git push --tags`. The APK appears under GitHub Releases.
**Done when:** the release page has `paise.apk`.

## Later phases (do NOT start without being told)
Phase 2: app lock with fingerprint, Supabase login and sync. Phase 3: reading UPI SMS.
