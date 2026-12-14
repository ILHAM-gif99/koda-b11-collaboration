import { input } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";

function printHistory() {
  displayBanner();
  console.log("");
  console.log("┌───────────────────────────────────────────────────────┐");
  console.log("│                     ORDER HISTORY                     │");
  console.log("├───────────────────────────────────────────────────────┤");
  if (state.history.length === 0) {
    console.log("│      No order history yet, Please place your order    │");
    console.log("└───────────────────────────────────────────────────────┘");
    return;
  }

  state.history.forEach((order, i) => {
    const totalItems = order.items.reduce((acc, item) => {
      return item.amount + acc;
    }, 0);

    const formattedItems = order.items
      .map((item) => `${item.name} (${item.amount})`.padEnd(37))
      .join(" │\n│                 ")
      .concat(
        ` │\n│                 ${`Total Item${totalItems > 1 ? "s" : ""} (${totalItems})`.padEnd(37)}`,
      );

    console.log(`│ Order         : ${String(i + 1).padEnd(37)} │`);
    console.log(`│ Order Number  : ${String(order.orderNo).padEnd(37)} │`);
    console.log(`│ Customer      : ${String(order.customer).padEnd(37)} │`);
    console.log(`│ Time          : ${String(order.time).padEnd(37)} │`);
    console.log(`│ Items         : ${formattedItems} │`);
    console.log(`│ Tax(10%)      : ${formatRupiah(order.tax).padEnd(37)} │`);
    console.log(`│ Total to Pay  : ${formatRupiah(order.total).padEnd(37)} │`);
    console.log(`│ Cash          : ${formatRupiah(order.pay).padEnd(37)} │`);
    console.log(`│ Change        : ${formatRupiah(order.change).padEnd(37)} │`);
    console.log("└───────────────────────────────────────────────────────┘");
  });
}

export async function historyScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  printHistory();

  await input({ message: "Press Enter to back to main menu..." });

  return { screen: "main", data: {}, message: "" };
}
