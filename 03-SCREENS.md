# 03 SCREENS

Every screen: `ScrollView`, top padding = safe area top + 16, side padding 20, bottom padding = enough to clear the tab bar (copy it from `HomeScreen.js`). Cards are `GlassCard`. Sections are a `type.h2` title above a card.

## 1. Home (`HomeScreen.js`) ALREADY BUILT
```
Today                          [gear]
┌──────────────────────────────┐
│        (ring 240px)          │
│     Safe to spend today      │
│           ₹166               │
│          of ₹246             │
└──────────────────────────────┘
┌─────────────┐ ┌──────────────┐
│Left this mo.│ │ Days to go   │
│   ₹5,101    │ │     21       │
└─────────────┘ └──────────────┘
Coming up                See all
┌──────────────────────────────┐
│ [icon] Phone EMI      ₹1,500 │
│        Due in 6 days         │
└──────────────────────────────┘
Recent                   See all
┌──────────────────────────────┐
│ [icon] Food             ₹80  │
└──────────────────────────────┘
```
Gear opens SettingsSheet. "See all" under Recent goes to Activity tab. "See all" under Coming up goes to Plans tab.

## 2. Add sheet (`AddSheet.js`) ALREADY BUILT
Segmented Expense/Income, big amount, category chips (scroll sideways), number pad, black Save button.

## 3. Activity (`ActivityScreen.js`)
```
Activity
Today                       ₹80      <- day title (h2) left, day total (small, grey) right
┌──────────────────────────────┐
│ [icon] Food        10:42 am ₹80 │
└──────────────────────────────┘
Yesterday                  ₹120
┌ ... ┐
```
- Title "Activity" (`type.title`).
- Use `groupByDay(state.transactions)`. One section per group: title row, then a `GlassCard padding={0}` with `ListRow`s.
- Row: icon = category icon (income: `arrow-down-outline`), title = category label (income: "Income"), subtitle = time, right = amount (income starts with +).
- Long-press a row: `Alert.alert('Delete this entry?', formatINR(amount), [Cancel, Delete])`. Delete dispatches `DELETE_TX`.
- Empty state: one GlassCard with text "No entries yet. Tap + to add one."

## 4. Plans (`PlansScreen.js`)
```
Plans
[ Bills | Goals ]       <- Segmented
```
**Bills tab**
- Top card: "Monthly bills" small grey, `BigNumber size="title"` = sum of active bills.
- Below: `GlassCard padding={0}` with one `ListRow` per item sorted by days until due. Icon `card-outline` (EMI) or `repeat-outline` (subscription). Title = name. Subtitle = `dueText(recurringStatus(item))` (plus " · N months left" for EMIs with monthsLeft). Right = amount. Tap the row to open BillSheet in edit mode.
- A `Button variant="glass" label="Add bill"` under the card opens BillSheet (new).
- Tapping a row opens BillSheet, which has a "Mark as paid this month" / "Mark as unpaid" button (dispatch `TOGGLE_PAID` with `monthKey` from `recurringStatus(item).monthKey`).

**BillSheet** (`src/screens/BillSheet.js`, a `Sheet` heightPct 0.9)
Fields, top to bottom: Name (TextInput), Amount (TextInput, numeric), Due day 1 to 28 (TextInput, numeric), Type (Segmented: EMI / Subscription), Months left (TextInput numeric, only if EMI, optional). Buttons: Save (solid), Mark as paid this month (glass, only when editing), Delete (text, only when editing, with confirm).
TextInput style: height 56, radius 18, background `c.glassFill`, border 1 `c.glassEdge`, padding 16, `type.body`, text colour `c.text`, placeholder colour `c.textFaint`.

**Goals tab**
- A list of goal cards (`GlassCard`), each: left a `Ring` (size 64, stroke 8) with the percent in the middle (`type.small`), right the goal name (`type.h2`), "₹saved of ₹target" (`type.small`, grey), and a `Button variant="glass" label="Add money"` (opens a small AmountSheet using NumberPad then dispatches `ADD_TO_GOAL`).
- Tap the name to edit (GoalSheet: Name, Target, Save, Delete).
- `Button variant="glass" label="New goal"` at the bottom.
- Empty state: "No goals yet. Add one to start saving."

## 5. Insights (`InsightsScreen.js`)
```
Insights
┌ This month ──────────────────┐
│       (donut 200px)          │
│   total spent ₹2,300 centre  │
│ ■ Food            ₹900  39%  │
│ ■ Transport       ₹400  17%  │
└──────────────────────────────┘
┌ Last 7 days ─────────────────┐
│  ▂ ▅ ▃ ▇ ▁ ▂ ▆              │
│  M T W T F S S               │
└──────────────────────────────┘
```
- Donut: `react-native-svg`, one `Circle` per category using `strokeDasharray`, stroke width 26, colours from `c.chart[index]`, a 2px gap between slices. Centre: "Spent" small grey + `BigNumber size="title"`.
- Legend rows: small square (12px, radius 4, `c.chart[index]`), category label, amount, percent (grey).
- Bars: `last7Days(transactions)`; 7 bars, width 24, radius 8, max height 120, bar height = total / max total * 120 (min 6). Today's bar `c.ink`, others `c.textFaint` at 40% opacity. Day letter under each bar (`type.micro`).
- Use only transactions in the current cycle for the donut (`inCycle`). Empty state text: "Add a few expenses to see your month."

## 6. SettingsSheet (`SettingsSheet.js`, Sheet heightPct 0.92)
Title "Settings" (`type.title`). Then in one GlassCard padding 0, rows with a TextInput or control on the right:
Salary (₹), Salary day (1 to 28), Savings % , Buffer %. Then a Segmented: System / Light / Dark (dispatch `SET_SETTINGS {appearance}`). Then `Button variant="glass" label="Export CSV"` (uses `Share.share({ message: toCSV(state.transactions) })` from react-native). Then `Button variant="text" label="Reset all data"` (confirm with Alert, then dispatch `RESET`).
Under the Savings and Buffer inputs show a small grey line: "Bills are added up automatically from Plans."
Numbers must be validated: salaryDay 1 to 28, percentages 0 to 50.

## 7. SetupSheet (`SetupSheet.js`, shown only when `settings.setupDone` is false)
Sheet heightPct 0.7, cannot be dismissed by tapping outside (pass `onClose={() => {}}`). Title "Set up Paise". Two inputs: "Monthly salary" and "Salary day (1 to 28)". Button "Continue" (disabled until salary > 0). On press: dispatch `SET_SETTINGS { salary, salaryDay, setupDone: true }`.
