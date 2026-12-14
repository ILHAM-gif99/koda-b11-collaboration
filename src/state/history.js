import { state } from "./index.js";
import { input } from "@inquirer/prompts";
import { exportReceiptToTxt } from "../screens/receipt.js";

export function addHistory(trx) {
  state.history.push(trx);
}

export async function searchHistory(orderNo) {
  const trx = state.history.find(
    (order) => String(order.orderNo) === String(orderNo).trim(),
  );

  if (!trx) {
    return {
      screen: "history",
      data: {},
      message: `Order number ${orderNo} not found in history.`,
    };
  }

  console.log(`\n[✓] Receipt no ${orderNo} printed successfully.`);
  await input({ message: "Press Enter to continue..." });
  return exportReceiptToTxt(trx);
}