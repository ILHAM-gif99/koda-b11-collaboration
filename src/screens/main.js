import { select } from "@inquirer/prompts";
import { displayBanner } from "../utils/display.js";

export async function mainScreen() {
  displayBanner();
  const selection = await select({
    message: "Choose option:",
    choices: [
      { name: "Menu List", value: "category" },
      { name: "Shopping Cart", value: "cart" },
      { name: "Order History", value: "history" },
      { name: "Exit", value: "exit" },
    ],
  });

  if (selection === "exit") {
    return { screen: "exit", data: {}, message: "" };
  }

  return { screen: selection, data: {}, message: "" };
}
