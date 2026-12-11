# 04 TECH

## Stack (fixed)
- Expo SDK 58 (React Native 0.88), plain JavaScript, Android only for now.
- No router library. `App.js` keeps a `tab` state and shows one screen at a time.
- Data: React `useReducer` + AsyncStorage (`src/store.js`). No database, no server.
- Animation: built-in `Animated` only.
- Glass: `expo-blur` (needs `BlurTargetView` on Android, already wired).
- Charts and rings: `react-native-svg`, hand-drawn.
- Font: Inter via `@expo-google-fonts/inter`.

## Create the project (Step 1)
```
npx create-expo-app@latest paise --template blank
cd paise
npx expo install expo-blur expo-haptics expo-notifications expo-status-bar react-native-svg react-native-safe-area-context @react-native-async-storage/async-storage @expo-google-fonts/inter expo-font @expo/vector-icons
```
Do not type versions. `expo install` picks the right ones. Commit `package-lock.json` (the GitHub build needs it).

## Folders
```
paise/
  App.js
  app.json
  package.json, package-lock.json
  .github/workflows/build-apk.yml
  src/
    theme.js        (ready-made)
    logic.js        (ready-made)
    store.js        (ready-made)
    reminders.js    (ready-made)
    components/     (ready-made: Glass, Background, PressScale, Button, Chip, Segmented,
                     ListRow, NumberPad, Ring, BigNumber, Sheet, TabBar, AddSheet)
    screens/        HomeScreen (ready-made), ActivityScreen, PlansScreen, BillSheet,
                    GoalSheet, AmountSheet, InsightsScreen, SettingsSheet, SetupSheet
```

## Data shapes (saved under AsyncStorage key `paise:v1`)
```
settings:     { salary, salaryDay, savingsPct, bufferPct, appearance: 'system'|'light'|'dark', setupDone }
transactions: [{ id, amount, category, type: 'expense'|'income', date: ISO string }]
recurring:    [{ id, name, amount, dueDay, kind: 'emi'|'sub', monthsLeft: number|null, active, paid: ['2026-12'] }]
goals:        [{ id, name, target, saved }]
```
Store actions (use with `dispatch`): `SET_SETTINGS {patch}`, `ADD_TX {tx}`, `DELETE_TX {id}`, `UPSERT_RECURRING {item}`, `DELETE_RECURRING {id}`, `TOGGLE_PAID {id, monthKey}`, `UPSERT_GOAL {item}`, `DELETE_GOAL {id}`, `ADD_TO_GOAL {id, amount}`, `RESET`.
To edit an existing item pass its `id` inside `item`; without an `id` a new one is created.

## Build and install (no laptop)
`build-apk.yml` runs on every push to `main`: installs packages, runs `expo prebuild`, builds a release APK with Gradle, uploads it as the artifact `paise-apk`.
The APK is signed with the default debug key. That is fine for personal use and GitHub Releases. (A real signing key is needed only if you publish on the Play Store later.)
To get it: GitHub repo, Actions tab, latest run, Artifacts, `paise-apk`, download, unzip, install `paise.apk`.
To publish a release: `git tag v1.0.0 && git push --tags`. The APK appears under Releases.

## Later (not now)
Supabase login and sync. The store is already one JSON object, so syncing it later is easy.

## Known quirks (already handled, do not "fix")
- On Android the blur needs `blurMethod="dimezisBlurView"` and a `blurTarget`. Already in `Glass.js`.
- A `BlurView` rendered before a FlatList does not update. We use ScrollView, and the tab bar and sheets are rendered after the content in `App.js`. Keep that order.
- Android gets no shadows on glass cards on purpose.
