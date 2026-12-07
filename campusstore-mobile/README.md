# CampusStore

CampusStore is a student project for browsing campus essentials. Assignment 1 introduces the Home screen, with a campus location, a search field and an introduction to the category section. North Campus is a sample location.

## Run on an iPhone

1. Install Node.js 22.13.1 (the version used for this project) and Expo Go with SDK 58 support.
2. Open a PowerShell terminal in the directory containing package.json.
3. Run `npm.cmd ci` to install the versions recorded in package-lock.json.
4. Connect the laptop and iPhone to the same Wi-Fi. Run `npm.cmd start -- --go` and keep the terminal open.
5. Scan the QR code with the iPhone Camera, then open CampusStore in Expo Go. Press Ctrl+C in the terminal when finished.

Use `npm.cmd run web` for a browser preview, `npm.cmd run typecheck` for TypeScript, and `npm.cmd run lint` for lint checks.

## Project structure

```text
src/
  app/_layout.tsx         Expo Router renders the current page through Slot
  app/index.tsx       Home screen and search state at /
  components/CategoryCard.tsx   Accessible image button and typed press callback
  data/categories.ts           Category type and four campus categories
assets/images/categories/      Bundled category photos
app.json              Expo app identity and Router configuration
package.json          Dependencies and development commands
package-lock.json     Reproducible npm installation
tsconfig.json         Strict TypeScript configuration
```

The app uses Expo SDK 58, React Native, TypeScript and Expo Router. Home uses native layout, text and input components. SafeAreaView comes from react-native-safe-area-context as in the Class 1 notes.

## Assignment 1 demo and evidence

At the A1 milestone, Home had one route, static display text and an uncontrolled native search field.

| Test | Expected result |
| --- | --- |
| Open the app in portrait | CampusStore, the tagline, North Campus, the search hint and Shop by Category are visible. Content clears the system bars. |
| Tap the search field and enter “notebook” | The keyboard opens and the field displays the word. The category introduction stays in place. Press Done to dismiss. |
| Rotate to landscape with rotation lock off, or increase iOS text size | Lines wrap. Swipe up when the content exceeds the available height and check the last line is reachable. Return to portrait. |

Device results and screenshot evidence are pending. Save the original iPhone captures under `docs/screenshots/assignment-1/`:

- `home-portrait.png` — full Home screen with the keyboard dismissed and the search hint visible.
- `home-compact.png` — landscape or larger text, scrolled as needed to show the category introduction.

The milestone tag is `assignment-1`. Record actual device results and link the captures here before tagging the verified submission.

## Checks performed for A1

TypeScript and Expo lint both exited successfully. Expo Doctor passed 20 of 20 checks. Metro served the iOS development bundle, and the iOS production export produced a Hermes bundle. In Edge at 320 × 568, Home rendered its text and search accepted “notebook”. At 320 × 200, the content scrolled vertically with zero horizontal overflow. The iPhone demo still requires a physical test.

## Assignment 2 — Interactive Home

Home keeps the search field and its preview in sync through `searchQuery`, `value` and `onChangeText`. Clear resets the field. Spaces alone still enable Clear, and the preview appears once the trimmed query contains text. All four categories stay visible for any query.

Each `Category` has a string ID, name and image key. Home maps the typed array into two columns using stable IDs. Each card resolves its local photo and passes the selected category to Home through `onPress(category)`. Home displays its name in a native alert. The app has one route, `/`.

Photos are bundled from Unsplash: [stationery](https://images.unsplash.com/photo-1531346878377-a5be20888e57), [coffee](https://images.unsplash.com/photo-1442512595331-e89e73853f31), [headphones](https://images.unsplash.com/photo-1505740420928-5e560c06d30e), [bottles](https://images.unsplash.com/photo-1602143407151-7111542de6e8).

### iPhone demo and screenshots

Use the Expo Go instructions above. Save original captures under `docs/screenshots/assignment-2/`. Device confirmation and image links are pending.

| Action | Expected result | Screenshot |
| --- | --- | --- |
| Open Home and scroll through the grid | CampusStore header, category introduction, four labeled photos in two columns | home-categories.png |
| Type “pens” and dismiss the keyboard | Clear and “Searching for: pens” are visible. All four categories are still available. | search-preview.png |
| Tap Clear, then enter only spaces | Clear empties the field and hides the preview. Spaces show Clear with no preview. | |
| Clear again. Tap each category and dismiss its alert | Each title matches the pressed card. Dismissing returns to the same Home screen. Capture Campus Coffee. | category-alert.png |
