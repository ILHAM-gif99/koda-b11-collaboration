import { select } from "@inquirer/prompts";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

export async function mainScreen() {
  displayBanner();
  cartBanner();
  const selection = await select({
    message: "Choose option:",
    choices: [
      { name: "Menu List", value: "category" },
      { name: "Shopping Cart", value: "cart" },
      { name: "Order History", value: "history" },
      { name: "Analytics", value: "analytics" },
      { name: "Exit", value: "exit" },
    ],
  });

  if (selection === "exit") {
    return { screen: "exit", data: {}, message: "" };
  }

  return { screen: selection, data: {}, message: "" };
}
