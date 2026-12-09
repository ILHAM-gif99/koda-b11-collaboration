import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    cartItems.push({ ...obj, quantity });
  }
};

const showMenu = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data);
  console.log("=============== " + category + " ===============\n");
  items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " : " + item.price);
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data, userAnswer) => {
  let show = true;

  while (show) {
    showMenu(data);
    console.log(
      `[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`,
    );
    let answer = (await userAnswer("Pilih menu pilihan anda : "))
      .trim()
      .toLowerCase();

    if (answer == "keluar") {
      open = false;
    } else {
      const itemSelect = data[verifyUserInput.menuItem(answer, data.length)];
      if (itemSelect) {
        const quan = parseInt(await userAnswer("Masukan jumlah item : "));
        if (verifyUserInput.quantiy(quan)) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
          if (cont === "tidak" || cont === "t") {
            open = false;
          }
        } else {
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
    console.clear();
  }
  return cartItems;
};

export async function orderMenu(userAnswer) {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │   1. Sarapan Pagi    │");
  console.log(" │   2. Daging Sapi     │");
  console.log(" │   3. Ayam            │");
  console.log(" │   4. Ikan            │");
  console.log(" │   5. Minuman         │");
  console.log(" │   6. Makanan Penutup │");
  console.log(" │   7. Happy Meal      │");
  console.log(" │   8. Camilan         │");
  console.log(" │   0. Keluar          │");
  console.log("  ====================== ");
  console.log();

  const question1 = await userAnswer("Pilih kategory: ");

  switch (question1) {
    case "1":
      menuSelection(menuCategories[0], userAnswer);
    case "2":
      menuSelection(menuCategories[1], userAnswer);
    case "3":
      menuSelection(menuCategories[2], userAnswer);
    case "4":
      menuSelection(menuCategories[3], userAnswer);
    case "5":
      menuSelection(menuCategories[4], userAnswer);
    case "6":
      menuSelection(menuCategories[5], userAnswer);
    case "7":
      menuSelection(menuCategories[6], userAnswer);
    case "8":
      menuSelection(menuCategories[7], userAnswer);
    case "0":
      break;
  }
}

export { menuSelection };
