import { confirm, input, number } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { clearCart } from "../state/cart.js";
import { addHistory } from "../state/history.js";
import { formatRupiah, dateTimeFormat } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";

function printCheckout(subTotalOrder, tax, grandTotal) {
  displayBanner();
  console.log("");
  console.log(
    " ┌─────────────────────────────────────────────────────────────────┐",
  );
  console.log(
    " │                            CHECKOUT                             │",
  );
  console.log(
    " ├─────────────────────────────────────────────────────────────────┤",
  );

  state.cart.forEach(({ menu, jumlah, subtotal }, index) => {
    console.log(
      ` │ ${(index + 1).toString().padEnd(1)}. ${menu.name.padEnd(30)} (${jumlah.toString().padStart(2)} x ${formatRupiah(menu.price).padStart(9)}) = ${formatRupiah(subtotal).padStart(10)} │`,
    );
  });
  console.log(
    " ├─────────────────────────────────────────────────────────────────┤",
  );
  console.log(
    ` │ Total Order   : ${formatRupiah(subTotalOrder).padStart(47)} │`,
  );
  console.log(` │ PB1 (10%)     : ${formatRupiah(tax).padStart(47)} │`);
  console.log(` │ Total Payment : ${formatRupiah(grandTotal).padStart(47)} │`);
  console.log(
    " └─────────────────────────────────────────────────────────────────┘",
  );
}

export async function checkoutScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const rateTax = 0.1;
  const subTotalOrder = state.cart.reduce(
    (total, item) => total + item.subtotal,
    0,
  );
  const tax = Math.round(subTotalOrder * rateTax);
  const grandTotal = subTotalOrder + tax;

  printCheckout(subTotalOrder, tax, grandTotal);

  const ok = await confirm({ message: "Confirm Payment?" });
  if (!ok) {
    return {
      screen: "cart",
      data: {},
      message: "Checkout cancelled.",
    };
  }

  const customerName = await input({
    message: "Please enter customer name: ",
    validate: (value) => {
      if (!value.trim()) {
        return "Customer name cannot be empty!";
      }
      return true;
    },
  });

  const pay = await number({
    message: "Please enter payment amount: ",
    min: grandTotal,
    step: 0.01,
  });

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    // time: new Date().toLocaleString("id-ID"),
    time: dateTimeFormat(new Date()),
    customer: customerName.trim(),
    items: state.cart.map(({ menu, jumlah }) => ({
      name: menu.name,
      price: menu.price,
      amount: jumlah,
    })),
    subtotal: subTotalOrder,
    tax,
    total: grandTotal,
    pay,
    change,
  };

  addHistory(trx);
  clearCart();

  await input({
    message: "Payment Successfull, Press Enter to continue....",
  })

  return {
    screen: "receipt",
    data: { orderNo: trx.orderNo },
    message: "",
  };
}
