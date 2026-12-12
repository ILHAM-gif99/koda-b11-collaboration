import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

function formatRupiah(num, { withDecimal = false } = {}) {
  const value = Number(num);

  if (num === null || num === undefined || num === "" || Number.isNaN(value)) {
    return " Rp.0";
  }

  const isNegative = value < 0;
  const formattedNumber = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: withDecimal ? 2 : 0,
    maximumFractionDigits: withDecimal ? 2 : 0,
  }).format(Math.abs(value));

  return ` ${isNegative ? "-" : ""}Rp.${formattedNumber}`;
}

function separateCamelCase(str) {
    let upperChar = str.slice(0,1).toUpperCase() + str.slice(1)
    return upperChar.replace(/([a-z])([A-Z])/, "$1 $2");
}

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
  const items = Object.values(data)[0];
  console.log("=============== " + separateCamelCase(category.toString()) + " ===============\n");
 items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " :" + formatRupiah(item.price));
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
};

export const menuSelection = async (data, userAnswer) => {
  let show = true;

  while (show) {
    showMenu(data);

    let answer = await userAnswer("Pilih menu pilihan anda : ");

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

  const question1 = await userAnswer("Pilih kategori: ");

  switch (question1) {
    case 1:
      await menuSelection(menuCategories[0], userAnswer);
      break;
    case 2:
      await menuSelection(menuCategories[1], userAnswer);
      break;
    case 3:
      await menuSelection(menuCategories[2], userAnswer);
      break;
    case 4:
      await menuSelection(menuCategories[3], userAnswer);
      break;
    case 5:
      await menuSelection(menuCategories[4], userAnswer);
      break;
    case 6:
      await menuSelection(menuCategories[5], userAnswer);
      break;
    case 7:
      await menuSelection(menuCategories[6], userAnswer);
      break;
    case 8:
      await menuSelection(menuCategories[7], userAnswer);
      break;
    case 0:
      return;
  }
}
