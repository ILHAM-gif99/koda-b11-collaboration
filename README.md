# McDonald App

This is Command Line Interface app to order food and beverages from McDonald.

Features:

- Lists all menu available
- Pick menu to order
- Cart for bulk order
- Historical Transaction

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

# Folder structure

```
index.js                router loop and startup
src/
  state/
    index.js            shared state object
    menu.js             menu category and item data
    cart.js             cart mutation functions
    history.js          transaction history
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

   The screen router. It holds a `screens` table that maps a screen name to its function, and one loop that runs screens until the user exits. On each loop iteration the screen is cleared, then the screen is called with `data` and `message` from the previous screen.

2. src/state/index.js

   The exported `state` object that holds all shared state. Every file imports the same object, so a change in one screen is visible to the next one. It contains `menu`, `cart`, and `history`.

3. src/state/menu.js

   Menu category data, food and beverage names, and the price of each item.

4. src/state/cart.js

   Functions that change the cart: `addItem(item, quantity)` and `clearCart()`.

5. src/state/history.js

   `addHistory(trx)` adds a transaction to the history.

6. src/screens/

   One file for one screen. Each screen is an `async` function that prints its view, asks for input, then returns `{ screen, data, message }`. The next screen name is looked up in the router table in `index.js`.

   - main.js: main menu. Options to go to categories, cart, history, or exit.
   - category.js: category list. The choice is passed to the item screen through `data.categoryIndex`.
   - item.js: item list per category with the order quantity. After an item is added, the user returns to the item list with a status message.
   - cart.js: cart contents. If empty, only order and back are available. If it has items, checkout, order again, and back are available.
   - checkout.js: payment confirmation, customer name, and payment amount. The transaction is saved to history through `addHistory`, and the cart is emptied through `clearCart`.
   - receipt.js: transaction receipt. The user presses Enter to go back to the main menu.
   - history.js: list of past transactions. The user presses Enter to go back to the main menu.

7. src/utils/display.js

   `clearScreen()` clears the terminal screen.

8. src/utils/format.js

   `formatRupiah()` formats prices. `separateCamelCase()` and `formatCategoryLabel()` format category names.

9. src/utils/exit.js

   `exitMenu()` prints the goodbye message, then ends the program. The router calls it after the loop finishes.

> **_If a function or file is not listed here, please make a pull request for that function or file._**

> **Screens must not import each other. A screen only returns the name of the next screen, and the router runs it. If a screen needs to change data, call a function from `src/state/`.**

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
    exit@{ label: exitMenu in **utils/exit.js** }
    stop@{ shape: dbl-circ }

    start ---> router
    router ---> main
    main --> category
    main --> cart
    main --> history
    main --> exit
    category --> item
    item --> category
    item --> item
    cart --> category
    cart --> checkout
    cart --> main
    checkout --> cart
    checkout --> receipt
    receipt --> main
    history --> main
    exit ---> stop
```

Each arrow in the diagram is one router loop iteration. A screen returns the next screen name, the loop calls that screen, and this continues until the user chooses to exit.
