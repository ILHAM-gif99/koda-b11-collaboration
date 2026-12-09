import readline from "node:readline/promises";
import verifyUserInput from "./utils/verification.js";
import exit from "./utils/exit.js";
import history from "./menu/history.js";
import cart from "./menu/cart.js";
<<<<<<< HEAD
import { menuCategories, cartItems, historyOrder } from "./data/items.js";
import { menuSelection } from "./menu/main.js";
=======
import { menuCategories, cartItems } from "./data/items.js";
import exitMenu from "./utils/exit.js";
import { orderMenu } from "./menu/main.js";
>>>>>>> origin/main

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function prompt(question) {
  const res = await rl.question(question);
  return parseInt(res.trim());
}

async function ask(question) {
  const res = await rl.question(question);
  return res.trim();
}

let start = true;

do {
  console.log("");
  console.log("  ====================== ");
  console.log(" |         McD          │");
  console.log(" |======================|");
  console.log(" │  1. Menu List        │");
  console.log(" │  2. Shopping Cart    │");
  console.log(" │  3. Order History    │");
  console.log(" │  4. Exit             │");
  console.log("  ====================== ");

  let selection = await prompt("Choose option: ");

  switch (selection) {
<<<<<<< HEAD
    case 1: {
      console.log("\n=== KATEGORI MENU ===");
      menuCategories.forEach((catObj, index) => {
        const catName = Object.keys(catObj)[0];
        console.log(`${index + 1}. ${catName}`);
      });

      const catChoice = await prompt("Pilih kategori (nomor): ");
      const selectedCatObj = menuCategories[catChoice - 1];

      if (selectedCatObj) {
        const categoryName = Object.keys(selectedCatObj)[0];
        const selectedItems = Object.values(selectedCatObj)[0];
        await menuSelection(selectedItems, ask, categoryName);
      } else {
        console.log("Kategori tidak tersedia!");
      }
=======
    case 1:
      await orderMenu(prompt);
>>>>>>> origin/main
      break;
    }
    case 2: {
      const result = await cart(cartItems, prompt, rl);
      if (result === "exit") {
        start = false;
        exit(rl);
      }
      break;
    }
    case 3:
      history();
      break;
    case 4:
      exit(rl);
      start = false;
      break;
    default:
      console.log("Option is not available!");
      break;
  }
} while (start);