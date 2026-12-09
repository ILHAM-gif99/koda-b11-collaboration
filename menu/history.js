// Display History
export default function (historyOrder) {
  console.log("\n=== HISTORI PESANAN ===");

  if (historyOrder.length === 0) {
    console.log("Belum ada histori pesanan");
    return;
  }

  historyOrder.forEach((order, i) => {
    console.log("\nPesanan " + (i + 1));
    let total = 0;

    order.forEach((element) => {
      let subtotal = element.price * element.quantity;

      console.log("- " + element.name);
      console.log("  Kuantitas : " + element.quantity);
      console.log("  Subtotal  : Rp" + subtotal);

      total = total + subtotal;
    });

    console.log("Total Pesanan: Rp" + total);
  });
}
