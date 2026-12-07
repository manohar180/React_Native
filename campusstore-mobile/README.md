# CampusStore

CampusStore is an Expo SDK 58 app for browsing essentials at the sample North Campus location. Four categories contain eight products with bundled photos and sample prices in rupees. Home previews the search text while keeping every category available. ADD displays a product-specific “Cart coming soon.” alert.

## Run on an iPhone

1. From the React-Native repository root, open `campusstore-mobile` in PowerShell.
2. With Node.js 22.13.1 and npm installed, run `npm.cmd ci` on a fresh checkout.
3. Connect the laptop and iPhone to the same Wi-Fi. Run `npm.cmd start -- --go`.
4. Scan the QR code with Camera and open it in an SDK 58-compatible Expo Go. Keep Metro running for the demo.

Use `npm.cmd run web` for a browser preview, `npm.cmd run typecheck` for TypeScript, and `npm.cmd run lint` for lint.

## Navigation and source files

Home (`/`) and Explore (`/explore`) share native tabs. Pressing a Home card pushes `/category/[id]` onto the root Stack. Back returns to Home with its search text. Each valid category has a list header with its name, product count and ID. An unknown ID opens a separate error view.

```text
src/
  app/
    _layout.tsx           Root Stack
    (tabs)/
      _layout.tsx         Home and Explore tabs
      index.tsx           Home, search and category grid
      explore.tsx         Explore screen
    category/[id].tsx     Category lookup and product FlatList
  components/
    CategoryCard.tsx      Category photo, name and press callback
    ProductCard.tsx       Product photo, name, pack size, price and ADD
  data/
    categories.ts         Category type and local category array
    products.ts           Product type and local product array
assets/images/            Bundled category and product photos
docs/screenshots/         iPhone evidence by milestone
app.json                  Expo identity and Router configuration
package.json              Dependencies and development commands
package-lock.json         Reproducible npm installation
tsconfig.json             Strict TypeScript configuration
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

The image strings identify bundled photos. Each product's categoryId matches a category's id. The detail route uses find to look up one category and filter to collect its products. FlatList passes each product to renderItem, uses the product ID as its stable key, and lays out two cards per row. Prices stay numeric in the catalog. ProductCard formats the rupee price and calls its typed onAdd callback with the selected product.

## Milestones and saved screenshots

| Milestone | Change | Saved device evidence |
| --- | --- | --- |
| A1 · assignment-1 | Static Home, safe area, search input and category introduction | [Home](docs/screenshots/assignment-1/image.png) |
| A2 · assignment-2 | Controlled search, Clear, preview and reusable category cards | [Capture 1](docs/screenshots/assignment-2/1.png), [capture 2](docs/screenshots/assignment-2/2.png), [capture 3](docs/screenshots/assignment-2/3.png) |
| A3 · assignment-3 | Tabs and dynamic category navigation | [Home](docs/screenshots/assignment-3/home-tabs.png), [Explore](docs/screenshots/assignment-3/Explore-tab.png), [Coffee detail](docs/screenshots/assignment-3/Category-cafe.png) |
| A4 · assignment-4 | Filtered product cards using ScrollView and map, with ADD alerts | [Stationery](docs/screenshots/assignment-4/lecture-products.png), [coffee](docs/screenshots/assignment-4/cafe-products.png), [headphones](docs/screenshots/assignment-4/audio-products.png), [bottles](docs/screenshots/assignment-4/refill-products.png), [alert](docs/screenshots/assignment-4/add-campus-latte.png) |
| A5 · planned tag assignment-5 | Two-column FlatList with category counts and empty-list handling | Awaiting iPhone captures |

## Assignment 5 verification and device demo

TypeScript and Expo lint passed, and Expo exported the iOS bundle. At 320 × 568, each of the four category routes displayed its correct pair, photos, quantities, prices and count. The two photos aligned on one row without horizontal overflow. Back preserved the search preview, tabs switched, and Clear reset the field. A component check verified the stable IDs and all eight product-specific alert callbacks. Native alert appearance and iPhone header clearance require a device check.

| Category route | Expected products |
| --- | --- |
| /category/lecture | A5 Spiral Notebook ₹65 and Black Click Pen ₹15 |
| /category/cafe | Campus Latte ₹80 and Iced Milk Coffee ₹90 |
| /category/audio | Library Headphones ₹799 and Pocket Wireless Earbuds ₹999 |
| /category/refill | Campus Flask ₹349 and Clear Water Bottle ₹20 |

Save original screenshots under `docs/screenshots/assignment-5/`. Link the captures here after saving them.

| Filename | iPhone test |
| --- | --- |
| `01-product-grid.png` | Type pens on Home, dismiss the keyboard and open Campus Coffee. Capture the category title, “2 products” and both cards side by side. The header should clear the navigation bar. |
| `02-add-alert.png` | Tap ADD on Campus Latte and capture its name and “Cart coming soon.” Dismiss and check the same two cards remain. |
| `03-valid-empty.png` | Open the temporary Lab Supplies category described below. Capture its title, “0 products” and empty-list message. |
| `04-invalid-category.png` | Open the invalid link below. Capture “Category not found” and the Back control. |
| `05-home-after-back.png` | From a stocked category opened with pens in the Home search field, tap Back. Capture the retained preview, category cards and tabs. Switch to Explore and back, then tap Clear. |

**Reproduce a valid empty list.** For this demo only, add the following entry inside the categories array in `src/data/categories.ts`, save, and tap Lab Supplies on Home. It has a real category ID and zero matching products. Remove only this entry after the capture. This same temporary-category scenario passed in the browser, and the original catalog was restored.

```ts
{ id: 'empty-demo', name: 'Lab Supplies', image: 'notebooks' },
```

**Reproduce an unknown ID.** Append `/--/category/999` to your actual Metro Expo Go address, open it in iPhone Safari, and accept the Expo Go prompt. For example, `exp://192.168.1.20:8081/--/category/999`. Verify Back returns to Home. Direct entry and Back passed in the browser.

## Photo credits

Photos are bundled from Unsplash: [stationery](https://images.unsplash.com/photo-1531346878377-a5be20888e57), [coffee](https://images.unsplash.com/photo-1442512595331-e89e73853f31), [headphones](https://images.unsplash.com/photo-1505740420928-5e560c06d30e), [bottles](https://images.unsplash.com/photo-1602143407151-7111542de6e8).

Bundled product photos from Unsplash: [spiral notebook](https://images.unsplash.com/photo-1531346878377-a5be20888e57), [writing pen](https://images.unsplash.com/photo-1583485088034-697b5bc54ccd), [latte](https://images.unsplash.com/photo-1570968915860-54d5c301fa9f), [cold brew](https://images.unsplash.com/photo-1461023058943-07fcbe16d735), [headphones](https://images.unsplash.com/photo-1505740420928-5e560c06d30e), [earbuds](https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1), [campus bottle](https://images.unsplash.com/photo-1602143407151-7111542de6e8), [sports bottle](https://images.unsplash.com/photo-1523362628745-0c100150b504).
