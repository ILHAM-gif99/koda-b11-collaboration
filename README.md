# McDonald App

This is Command Line Interface app to order food and beverages from McDonald.

Features:

- Lists all menu available
- Pick menu to order
- Cart for bulk order
- Historical Transaction
- Promo code (discount) at checkout
- Today's weather based menu recommendation
- Receipt can be saved as a text file in `receipts/`
- Session analytics dashboard (most sold items, revenue, items bought together)
- Generate a combo menu from the analytics and add it to the `Combo Pilihan` category
- Order history starts preloaded with sample transactions

This app is written using NodeJS.

# CHECK BEFORE PULL REQUEST

1. Make sure the task is not being worked on by someone else (check trello).
2. Make sure your project folder is up to date.
3. Make sure your code runs locally.
4. Use `src/state/` as the only source of data. Screens do not modify the state arrays directly. Call a function from `state/`.
5. Use prompts from `@inquirer/prompts` (`select`, `input`, `number`, `confirm`). Do not build your own prompt with readline.

# How to run

```
npm install
npm start
```

The menu is fetched from GitHub and the weather recommendation needs the Open-Meteo API, so an internet connection is required.

# Folder structure

```
index.js                router loop and startup
menuCategories.json     menu data (also hosted on GitHub, fetched at startup)
receipts/               saved receipt text files
src/
  state/
    index.js            shared state object
    menu.js             menu category and item data
    cart.js             cart mutation functions
    history.js          transaction history
    analytics.js        analytics calculations and Combo Pilihan menu functions
    checkout.js         checkout summary printing
    promo.js            promo codes
    category.js         category name formatting
    item.js             category name formatting for the item screen heading
    shared.js           cart banner and exit confirmation
    seedHistory.json    sample transactions for the initial state
  screens/
    <name>.js           one file for one screen
  utils/
    <name>.js           general helpers
```

# What goes in each folder

| Folder         | Put here                                                                                         | Do not put here                                                    |
| -------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `src/state/`   | Shared data arrays and functions that change them, for example `addItem()` and `addHistory()`    | Printing, prompts, or any import of a prompt library               |
| `src/screens/` | One `async` function per screen that prints, prompts, and returns `{ screen, data, message }`    | Data stored in the module scope, or direct changes to state arrays |
| `src/utils/`   | General helpers that do not know the app flow, for example number formatting and screen clearing | Imports from `state/` or `screens/`                                |
| `index.js`     | The router table and the router loop                                                             | Screen logic                                                       |

When adding a new file, pick the folder by what the file does. A file that changes data goes in `state/`, a file the user interacts with goes in `screens/`, and a file that would work in any other CLI app goes in `utils/`.

# What each folder does

1. index.js

   The screen router. It holds a `screens` table that maps a screen name to its function, and one loop that runs screens until the user exits. On each loop iteration the screen is cleared, then the screen is called with `data` and `message` from the previous screen. At startup it fetches the menu, then runs the first screen. If loading fails, it asks whether to reload.

2. src/state/index.js

   The exported `state` object that holds all shared state. Every file imports the same object, so a change in one screen is visible to the next one. It contains `menu`, `cart`, and `history`. `history` starts as a copy of `src/state/seedHistory.json`, so the app opens with 14 sample orders already recorded.

3. src/state/menu.js

   `fetchMenuCategories()` downloads the menu from GitHub and returns it as the category and item data.

4. src/state/cart.js

   Functions that change the cart: `addItem(item, quantity, note)` and `clearCart()`.

5. src/state/history.js

   `addHistory(trx)` adds a transaction to the history and returns the transaction that was stored. If the order number is already used, the next free number is assigned instead, because the receipt screen looks orders up by order number.

6. src/state/analytics.js

   Calculations for the analytics screen, all based on `state.history`:

   - `getMostSoldItems()`: items ranked by quantity sold, with revenue.
   - `getSessionRevenue()`: number of transactions, gross sales, discount, tax, and net revenue.
   - `getFrequentPairs()`: pairs of items bought in the same order, ranked by how often that happened.
   - `getComboRecommendations()`: combo suggestions built from the frequent pairs. Each combo lists its items with the quantity usually ordered, and its total price.
   - `addComboToMenu(comboName, combo)`: saves a combo to the `Combo Pilihan` category. The category is created the first time a combo is added.
   - `removeComboFromMenu(comboName)`: deletes a combo. When the last one is deleted, the `Combo Pilihan` category is removed again.

7. src/state/checkout.js

   `printCheckout()` prints the checkout summary with the order total, promo, PB1 tax, and total payment.

8. src/state/promo.js

   `findPromo(code)` returns the promo for a code, or `null` when the code is not valid.

9. src/state/category.js

   `formatCategoryLabel()` turns a camelCase category name into a display label.

10. src/state/item.js

    `separateCamelCase()` puts spaces into a camelCase category name for the item screen heading.

11. src/state/shared.js

    `cartBanner()` prints the number of items in the cart at the top of the screen. `confirmExit()` asks for confirmation before exiting while the cart still has items.

12. src/screens/

    One file for one screen. Each screen is an `async` function that prints its view, asks for input, then returns `{ screen, data, message }`. The next screen name is looked up in the router table in `index.js`.

    - main.js: main menu. Options to go to categories, cart, history, analytics, or exit.
    - category.js: category list, with a `Today's recommendation` entry that opens the recommendation screen. The category choice is passed to the item screen through `data.categoryIndex`.
    - item.js: item list per category with the order quantity. After an item is added, the user returns to the item list with a status message. For the `Combo Pilihan` category it also prints what each combo contains, and offers a `Delete a combo` option.
    - cart.js: cart contents. If empty, only order and back are available. If it has items, checkout, order again, clear cart, remove item, and back are available.
    - dltitems.js: remove-item prompt used by the cart screen. Asks which item to remove and confirms before deleting it.
    - checkout.js: payment confirmation, promo code, customer name, and payment amount. The transaction is saved to history through `addHistory`, and the cart is emptied through `clearCart`.
    - receipt.js: transaction receipt. The user can save the receipt as a text file in `receipts/`, then goes back to the main menu.
    - history.js: searchable list of past transactions. Selecting an order opens its receipt.
    - recommendation.js: menu suggestion based on the current weather at McDonald's Cibubur. The picked item can be added to the cart.
    - analytics.js: session analytics dashboard. See the Analytics dashboard section below.

13. src/utils/display.js

    `clearScreen()` clears the terminal screen. `displayBanner()` prints the app banner. `displaySpinner()` shows the loading spinner while the menu is fetched.

14. src/utils/format.js

    `formatRupiah()` formats prices. `dateTimeFormat()` formats a date and time for the Asia/Jakarta timezone.

15. src/utils/exit.js

    `exitMenu()` asks for confirmation if the cart still has items, then prints the goodbye message and ends the program. The router calls it after the loop finishes.

> **_If a function or file is not listed here, please make a pull request for that function or file._**

> **Screens must not import each other. A screen only returns the name of the next screen, and the router runs it. If a screen needs to change data, call a function from `src/state/`.**

# Analytics dashboard

The `analytics` screen opens from the main menu. It is read-only: everything below is printed as soon as the screen opens, without asking for input.

- **Session revenue**: number of transactions, gross sales, discount, PB1 tax, and net revenue.
- **Most sold items**: the top 5 items by quantity sold, with their revenue.
- **Frequently bought together**: the top 5 pairs of items that appeared in the same order, with the number of orders.

The screen has two options:

- **Generate Combo Menu**: calculates combos from the item pairs that were bought together in 2 or more orders. The user picks one, gives it a name, and it is added to the `Combo Pilihan` category under that name. The option is disabled until at least one pair exists.
- **Back to Main Menu**.

A saved combo appears in the normal menu list under `Combo Pilihan`. The list shows the combo's price and the items it contains with their quantity. Combos can be ordered like any other menu item, and deleted again from that category.

> **_The analytics only cover the current session. Orders placed in a session are not saved, so after a restart the history is back to the sample orders in `seedHistory.json`._**

```mermaid
flowchart TB
    start@{ shape: circle }
    router@{ label: router loop in **index.js** }
    main@{ label: main }
    category@{ label: category }
    item@{ label: item }
    cart@{ label: cart }
    checkout@{ label: checkout }
    receipt@{ label: receipt }
    history@{ label: history }
    analytics@{ label: analytics }
    recommendation@{ label: recommendation }
    exit@{ label: exitMenu in **utils/exit.js** }
    stop@{ shape: dbl-circ }

    start ---> router
    router ---> main
    main --> category
    main --> cart
    main --> history
    main --> analytics
    main --> exit
    category --> item
    category --> recommendation
    category --> main
    item --> category
    item --> item
    item --> main
    recommendation --> recommendation
    recommendation --> category
    recommendation --> main
    cart --> category
    cart --> checkout
    cart --> cart
    cart --> main
    checkout --> cart
    checkout --> checkout
    checkout --> receipt
    receipt --> main
    history --> main
    history --> receipt
    analytics --> analytics
    analytics --> main
    exit ---> stop
```

Each arrow in the diagram is one router loop iteration. A screen returns the next screen name, the loop calls that screen, and this continues until the user chooses to exit.
