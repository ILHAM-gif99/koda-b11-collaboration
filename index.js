import { mainScreen } from "./src/screens/main.js";
import { categoryScreen } from "./src/screens/category.js";
import { itemScreen } from "./src/screens/item.js";
import { cartScreen } from "./src/screens/cart.js";
import { checkoutScreen } from "./src/screens/checkout.js";
import { receiptScreen } from "./src/screens/receipt.js";
import { historyScreen } from "./src/screens/history.js";
import exitMenu from "./src/utils/exit.js";
import { clearScreen } from "./src/utils/display.js";
import fetchMenuCategories from "./src/state/menu.js";
import { state } from "./src/state/index.js";

const screens = {
  main: mainScreen,
  category: categoryScreen,
  item: itemScreen,
  cart: cartScreen,
  checkout: checkoutScreen,
  receipt: receiptScreen,
  history: historyScreen,
};

try {
  state.menu = await fetchMenuCategories();
  let next = { screen: "main", data: {}, message: "" };

  while (next.screen !== "exit") {
    clearScreen();
    next = await screens[next.screen]({
      ...next.data,
      message: next.message,
    });
  }

  exitMenu();
} catch (err) {
  // Ctrl+C during any prompt rejects with ExitPromptError
  if (err.name === "ExitPromptError") {
    exitMenu();
  }
  throw err;
}
