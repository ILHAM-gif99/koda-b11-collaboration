import { state } from "./index.js";

export function addItem(item, quantity, note) {
  const exist = state.cart.find(
    (cartItem) => cartItem.menu.name === item.name,
  );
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

export function clearCart() {
  state.cart.length = 0;
}
