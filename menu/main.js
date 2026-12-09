import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

function separateCamelCase(str) {
    let upperChar = str.slice(0,1).toUpperCase() + str.slice(1)
    return upperChar.replace(/([a-z])([A-Z])/, "$1 $2");
}

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.name === obj.name);
  if (exist) {
    exist.quantity += quantity;
  } else {
    cartItems.push({
      name: obj.name,
      price: obj.price,
      quantity,
    });
  }
};

<<<<<<< HEAD
const showMenu = (items, startIdx = 0, stopIdx = items.length, categoryName = "MENU") => {
  const visibleItems = items.slice(startIdx, stopIdx);
  console.log(`\n=============== ${categoryName} ===============\n`);
  visibleItems.forEach((item, idx) => {
    console.log(`${startIdx + idx + 1}. ${item.name} : Rp${item.price}`);
  });
  console.log("\n=============================================");
  console.log("Ketik 'next' / '>' untuk lanjut, 'prev' / '<' untuk sebelumnya");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
};

const menuSelection = async (data, userAnswer, categoryName = "MENU") => {
  if (!Array.isArray(data) || data.length === 0) {
    console.log("Data menu tidak tersedia.");
    return cartItems;
  }

=======
const showMenu = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data)[0];
  console.log("=============== " + separateCamelCase(category.toString()) + " ===============\n");
  items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " : " + item.price);
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
};

export const menuSelection = async (data, userAnswer) => {
>>>>>>> origin/main
  let show = true;
  let str = 0;
  let stp = 10;

  while (show) {
<<<<<<< HEAD
    showMenu(data, str, stp, categoryName);
    console.log(
      `[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`
    );
=======
    showMenu(data);

    let answer = await userAnswer("Pilih menu pilihan anda : ");
>>>>>>> origin/main

    const rawAnswer = await userAnswer("Pilih menu pilihan anda : ");
    const answer = String(rawAnswer).trim().toLowerCase();

    if (answer === "keluar") {
      show = false;
    } else if (answer === "next" || answer === ">") {
      if (stp < data.length) {
        str += 10;
        stp += 10;
      }
    } else if (answer === "prev" || answer === "<") {
      if (str >= 10) {
        str -= 10;
        stp -= 10;
      }
    } else {
<<<<<<< HEAD
      const idx = verifyUserInput.menuItem(answer, data.length);
      const itemSelect = typeof idx === "number" ? data[idx] : undefined;

=======
      const itemSelect = data[verifyUserInput.menuItem(answer, data.length)];
>>>>>>> origin/main
      if (itemSelect) {
        const quan = Number(await userAnswer("Masukan jumlah item : "));
        if (verifyUserInput.quantity(quan)) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");

          const contRaw = await userAnswer(
            "Apakah ingin lanjut berbelanja ? (ya/tidak) : "
          );
          const cont = String(contRaw).trim().toLowerCase();

          if (cont === "tidak" || cont === "t") {
            show = false;
          }
        } else {
          console.log("Jumlah tidak valid");
        }
      } else {
        console.log("Pilihan tidak ada!!");
      }
    }
  }

  return cartItems;
};

<<<<<<< HEAD
export { menuSelection };
=======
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
>>>>>>> origin/main
