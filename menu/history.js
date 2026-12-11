
import { historyOrder } from "../data/items.js";

export function addHistory(trx) {
    historyOrder.push(trx);
}

// Display History
export default function displayHistory() {
    console.log("\n  ┌───────────────────┐ ");
    console.log("  |   ORDER HISTORY   |");
    console.log("  └───────────────────┘ ");

    if (historyOrder.length === 0) {
        console.log("  Belum ada histori pesanan");
        return;
    }

    historyOrder.forEach((order, i) => {
        const items = order.items
            .map(item => `${item.name} (${item.amount})`)
            .join(", ");

        console.log("\n================================");
        console.log(`Pesanan       : ${  i + 1}`);
        console.log(`No. Pesanan   : ${  order.orderNo}`);
        console.log(`Customer      : ${  order.customer}`);
        console.log(`Waktu         : ${  order.time}`);
        console.log(`Item          : ${  items}`);
        console.log(`Total Bayar   : Rp${  order.total.toLocaleString("id-ID")}`);
        console.log("================================");
    });
}