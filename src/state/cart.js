import { state } from "./index.js";
import { cartBanner } from "./shared.js";
import { select } from "@inquirer/prompts";

cartBanner();
export function addItem(item, quantity, note) {
  const exist = state.cart.find((cartItem) => cartItem.menu.name === item.name);
  if (exist) {
    exist.jumlah += quantity;
    exist.subtotal = exist.jumlah * item.price;
    exist.note = note || "";
    return exist;
  }

  const newEntry = {
    menu: item,
    jumlah: quantity,
    subtotal: item.price * quantity,
    note: note || "",
  };
  state.cart.push(newEntry);
  return newEntry;
}

export async function clearCart() {
  const choice = await select({
    message: "Choose an option:",
    choices: [
      { name: "Are you sure?", value: "yes" },
      { name: "Cancel", value: "no" },
    ],
  });
  if (choice === "no") {
    return { screen: "cart", data: {}, message: "" };
  }
  state.cart = [];
}
