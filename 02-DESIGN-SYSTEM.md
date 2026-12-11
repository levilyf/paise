# 02 DESIGN SYSTEM

Look: **Apple-clean, black and white, frosted glass, very light purple-white.** Calm, big numbers, lots of space.
All values live in `src/theme.js`. This file explains how to use them.

## Colours (from `useTheme().c`)
- Page background `c.bg` = `#F5F3FA` (light) / `#0B0A10` (dark). Behind it sit soft violet glows (`Background.js`). They are saturated on purpose so the glass never looks grey.
- Text `c.text`, secondary text `c.textSub`, faint text and inactive icons `c.textFaint`.
- The only "accent" is black: `c.ink` with `c.onInk` on top. In dark mode ink becomes white.
- Cards `c.glassFill` with a 1px `c.glassEdge` border.
- Rings, charts, bars: only `c.ink`, `c.track` and the 8 greys in `c.chart`.
- Overspent or negative: show the number with a minus sign. Do NOT use red.

## Glass rules
- **GlassCard** (inside screens): see-through white fill + shiny edge. No blur. Radius 24.
- **GlassBlur** (tab bar, bottom sheets): real blur + `blurFill` + `vibrancy` tint. The vibrancy layer is the "saturation lift": it adds violet on top of the blur so what is behind never looks dull.
- Blur only works if: (a) the screens and `Background` are inside `<BlurTargetView>`, and (b) the tab bar and sheets are siblings outside it. `App.js` already does this. Never move things around.
- If the phone cannot blur, `GlassBlur` falls back to the translucent fill automatically.

## Typography (Inter)
| Style | Use | Size |
|---|---|---|
| `type.hero` | the one big number per screen | 56 |
| `type.title` | screen titles, secondary big numbers | 28 |
| `type.h2` | section titles ("Coming up") | 20 |
| `type.number` | numbers in rows | 17 |
| `type.body` | row titles, buttons | 16 |
| `type.small` | labels, subtitles | 13 |
| `type.micro` | tab labels | 11 |
Always set colour from the theme. Labels are grey (`textSub`), numbers are black (`text`).

## Spacing and shape
- Screen side padding 20. Gap between cards 16. Gap between a section title and its card 8.
- Card radius 24, sheet radius 32, button radius 18, chip radius 14, tab bar fully round.
- Buttons are 56 high. Rows are 64 high. Chips are 44 high. Tab bar is 64 high.
- One hero element per screen. Everything else is quiet.

## Motion
- Every tappable thing is wrapped in `PressScale` (squishes to 96% with a spring, plus a tiny haptic).
- Numbers count up/down over 600ms (`BigNumber`). Rings fill over 800ms (`Ring`).
- Sheets slide up with a spring; the dim background fades in.
- The + button gives a medium haptic.
- No other animations. No bouncing, no fading in lists.

## Icons
Ionicons only (`@expo/vector-icons`). Outline style, size 20 in rows, 24 in the tab bar. The active tab uses the filled version.

## Tab bar
Floating pill, 20px from the sides, 16px above the bottom safe area, height 64. Four tabs, each with icon and label. A separate black round + button (64) sits to the right with a 12px gap. Already built in `TabBar.js`.

## Don'ts
No borders on cards other than the glass edge. No drop shadows on Android. No gradients except the background glows. No more than 2 font weights on one card. No all-caps text. No emojis.
