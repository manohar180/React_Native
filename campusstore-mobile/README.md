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
  app/_layout.tsx              Root Stack
  app/(tabs)/_layout.tsx       Native Home and Explore tabs
  app/(tabs)/index.tsx         Home screen and search state at /
  app/(tabs)/explore.tsx       Explore tab
  app/category/[id].tsx        Category detail and unknown-ID fallback
  components/CategoryCard.tsx   Accessible image button and typed press callback
  components/ProductCard.tsx   Product image, name, quantity, price and ADD
  data/products.ts             Typed product catalog with category IDs
  data/categories.ts           Category type and four campus categories
assets/images/categories/      Bundled category photos
assets/images/products/        Bundled product photos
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

Each `Category` has a string ID, name and image key. Home maps the typed array into two columns using stable IDs. Each card resolves its local photo and passes the selected category to Home through `onPress(category)`. At the A2 milestone, Home displayed its name in a native alert on the single Home route.

Photos are bundled from Unsplash: [stationery](https://images.unsplash.com/photo-1531346878377-a5be20888e57), [coffee](https://images.unsplash.com/photo-1442512595331-e89e73853f31), [headphones](https://images.unsplash.com/photo-1505740420928-5e560c06d30e), [bottles](https://images.unsplash.com/photo-1602143407151-7111542de6e8).

### iPhone demo and screenshots

Use the Expo Go instructions above. Save original captures under `docs/screenshots/assignment-2/`. Saved A2 captures: [1](docs/screenshots/assignment-2/1.png), [2](docs/screenshots/assignment-2/2.png), [3](docs/screenshots/assignment-2/3.png).

| Action | Expected result | Screenshot |
| --- | --- | --- |
| Open Home and scroll through the grid | CampusStore header, category introduction, four labeled photos in two columns | home-categories.png |
| Type “pens” and dismiss the keyboard | Clear and “Searching for: pens” are visible. All four categories are still available. | search-preview.png |
| Tap Clear, then enter only spaces | Clear empties the field and hides the preview. Spaces show Clear with no preview. | |
| Clear again. Tap each category and dismiss its alert | Each title matches the pressed card. Dismissing returns to the same Home screen. Capture Campus Coffee. | category-alert.png |

## Assignment 3 — Category navigation

Home and Explore share a native tab bar. Selecting a Home card pushes a category detail screen onto the root Stack. Its typed route parameter identifies the category in the local array. Back returns to Home with the search field and cards ready to use.

| Card | Route |
| --- | --- |
| Lecture Stationery | `/category/lecture` |
| Campus Coffee | `/category/cafe` |
| Study Headphones | `/category/audio` |
| Refill Bottles | `/category/refill` |

### Verification and iPhone evidence

TypeScript and lint passed. Expo exported the iOS bundle. In a 375 × 667 browser viewport, all four cards opened the matching title, ID and placeholder. The Back control restored Home and its search text. Explore, Home, Clear, direct entry to /category/999, and Back from that error screen also passed. The physical iPhone demo is pending.

Run the app in Expo Go using the steps above. Save your original screenshots in `docs/screenshots/assignment-3/`.

| Screenshot | Capture on iPhone |
| --- | --- |
| `01-home-tabs.png` | Type pens on Home and dismiss the keyboard. Show the search preview, category grid and Home/Explore tabs. |
| `02-category-cafe.png` | Tap Campus Coffee. Show the stack title, Back control, cafe ID and Products coming next. |
| `03-explore-tab.png` | Tap Back, confirm pens is still there, then switch to Explore. Show its content and selected tab. |
| `04-category-not-found.png` | Open the invalid deep link. Show the Category header, Category not found message and Back control. |

For the invalid link, copy the Expo Go LAN address from Metro, such as `exp://192.168.1.20:8081`. Use your actual address and port, append `/--/category/999`, and open the resulting URL on the iPhone in Safari. Accept the prompt to open Expo Go. Back should take you to Home. Also tap each of the other three category cards and check its name and ID against the table.

## Assignment 4 — Category products

Each category now shows two products from a local sample catalog. Each Product has a unique string ID, a categoryId matching a Category ID, a name, numeric price in rupees, quantity text and a bundled image key. The category screen uses find for the category, filter for its products and map inside the existing ScrollView. Each ProductCard passes its product to the screen's onAdd callback. The native alert displays the product name and “Cart coming soon.”

| Category | Products and sample prices | iPhone screenshot |
| --- | --- | --- |
| Lecture Stationery | A5 Spiral Notebook ₹65, Black Click Pen ₹15 | `01-lecture-products.png` |
| Campus Coffee | Campus Latte ₹80, Iced Milk Coffee ₹90 | `02-cafe-products.png` |
| Study Headphones | Library Headphones ₹799, Pocket Wireless Earbuds ₹999 | `03-audio-products.png` |
| Refill Bottles | Campus Flask ₹349, Clear Water Bottle ₹20 | `04-refill-products.png` |

### A4 verification and iPhone demo

At 320 × 568, the browser checks opened all four categories from Home, checked product names, prices, quantities and photos, and returned with the search query intact. Explore, Clear, the unknown category route and Back also passed. An isolated callback test checked all eight ADD buttons against a substitute for the native Alert API. The iOS bundle included all eight product photos.

Open CampusStore in Expo Go using the run instructions above. Enter pens on Home and dismiss the keyboard. Open each category in the table. Confirm the heading and first card appear below the iPhone navigation bar and both products are reachable. Tap each ADD and verify its exact product name in the alert. After dismissing, the same product list should remain visible. Use Back to confirm Home still shows the search preview. Open /category/999 using the A3 deep-link instructions and verify the unknown-category message.

Save the four category screenshots above under `docs/screenshots/assignment-4/`. Include the category heading and both cards where possible. Save a fifth screenshot, `05-add-campus-latte.png`, with the Campus Latte alert open. Physical-device confirmation and A4 screenshots are pending.

Bundled product photos from Unsplash: [spiral notebook](https://images.unsplash.com/photo-1531346878377-a5be20888e57), [writing pen](https://images.unsplash.com/photo-1583485088034-697b5bc54ccd), [latte](https://images.unsplash.com/photo-1570968915860-54d5c301fa9f), [cold brew](https://images.unsplash.com/photo-1461023058943-07fcbe16d735), [headphones](https://images.unsplash.com/photo-1505740420928-5e560c06d30e), [earbuds](https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1), [campus bottle](https://images.unsplash.com/photo-1602143407151-7111542de6e8), [sports bottle](https://images.unsplash.com/photo-1523362628745-0c100150b504).
