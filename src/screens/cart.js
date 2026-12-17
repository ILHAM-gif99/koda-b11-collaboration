import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";
import { clearCart } from "../state/cart.js";
import { deleteCartItems } from "./dltitems.js";
import { editCartQuantity } from "./editqty.js";

function printCart() {
  displayBanner();
  console.log("");
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                          CART                          │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  let totalItem = 0;
  let totalHarga = 0;
  for (let i = 0; i < state.cart.length; i++) {
    const item = state.cart[i];
    const subTotal = item.menu.price * item.jumlah;
    totalItem += item.jumlah;
    totalHarga += subTotal;

    console.log(
      ` │ ${(i + 1).toString().padEnd(2)}. ${item.menu.name.padEnd(32)} ${item.jumlah.toString().padStart(2)} x ${formatRupiah(item.menu.price).padStart(12)} │`,
    );

    if (item.note) {
      console.log(` │ Note: ${item.note.padEnd(48)} │`);
    }
  }
  const totalItemPcs = `${totalItem} Pcs`;
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ Total Item : ${totalItemPcs.padStart(41)} │`);
  console.log(` │ Price      : ${formatRupiah(totalHarga).padStart(41)} │`);
  console.log(" └────────────────────────────────────────────────────────┘");
}

export async function cartScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  if (state.cart.length === 0) {
    console.log("");
    console.log(" ┌─────────────────────┐");
    console.log(" │    CART IS EMPTY    │");
    console.log(" └─────────────────────┘");

    const answer = await select({
      message: "Choose an option:",
      choices: [
        { name: "Order", value: "order" },
        { name: "Back", value: null },
      ],
    });

    if (answer === null) {
      return { screen: "main", data: {}, message: "" };
    }

    return { screen: "category", data: {}, message: "" };
  }

  printCart();

  const choice = await select({
    message: "Choose an option:",
    choices: [
      { name: "Checkout", value: "checkout" },
      { name: "Order again", value: "order" },
      { name: "Clear Cart", value: "clear" },
      { name: "Remove Item", value: "remove" },
      { name: "Edit Quantity", value: "edit" },
      new Separator(),
      { name: "Back", value: null },
    ],
  });

  if (choice === null) {
    return { screen: "main", data: {}, message: "" };
  }

  if (choice === "order") {
    return { screen: "category", data: {}, message: "" };
  }

  if (choice === "clear") {
    await clearCart();
    return { screen: "cart", data: {}, message: "Cart Cleared!!!" };
  }
  if (choice === "remove") {
    await deleteCartItems();
    return { screen: "cart", data: {}, message: "" };
  }

  if (choice === "edit") {
    await editCartQuantity();
    return { screen: "cart", data: {}, message: "" };
  }

  return { screen: "checkout", data: {}, message: "" };
}
