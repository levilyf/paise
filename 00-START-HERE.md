# 00 START HERE (read this first, every session)

You are building **Paise**, a personal money app for Android (React Native + Expo, plain JavaScript).
Every decision is already made in these files. Your job is to follow them exactly.

## Rules (never break these)
1. Work on **one step at a time** from `06-BUILD-STEPS.md`. Finish a step, run its "Done when" check, then stop and report. Do not start the next step until told.
2. **Never invent features, screens, colours, sizes or libraries.** If it is not in these files, do not add it.
3. **Never type a raw colour, font size, spacing or radius** in a screen or component. Import from `src/theme.js`. If a value is missing, stop and ask.
4. **Never write money maths in a screen.** Use the functions in `src/logic.js`.
5. **Never edit** `src/theme.js`, `src/logic.js`, `src/components/*` unless a step tells you to. They are ready-made and tested.
6. Build every new screen by copying the pattern in `src/screens/HomeScreen.js`.
7. Only `GlassCard` for cards inside screens. Only `GlassBlur` for the tab bar and sheets. Never put a `BlurView` anywhere else.
8. Install packages ONLY with `npx expo install <name>` (it picks the right version). Never type a version number by hand. Never use `npm install` for Expo packages.
9. Use ONLY the built-in `Animated` from react-native for animation. Do NOT install reanimated, moti or any animation library.
10. No colours except black, white, greys and the purple tint already in the theme. No red or green anywhere.
11. If something fails twice, **stop and report** the exact error text. Do not try random fixes.
12. After each step: commit with the message `step N: <name>` and push to `main`.

## Files you have
| File | What it is |
|---|---|
| 01-PRODUCT.md | What the app does |
| 02-DESIGN-SYSTEM.md | How it must look |
| 03-SCREENS.md | Every screen, top to bottom |
| 04-TECH.md | Stack, folders, data shapes |
| 05-LOGIC.md | The money rules (already coded in logic.js) |
| 06-BUILD-STEPS.md | The order to build in |
| src/ (code) | Ready-made theme, logic, store, components, Home screen |
| App.js, app.json | Ready-made app shell and config |
| build-apk.yml | Goes to `.github/workflows/build-apk.yml` |

## Words you must use in the UI
"Safe to spend today", "Left this month", "Coming up", "Recent", "Add expense", "Add income", "Plans", "Activity", "Insights". Sentence case. No emojis. No exclamation marks.
