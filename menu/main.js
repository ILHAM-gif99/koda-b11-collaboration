import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

function separateCamelCase(str) {
  let upperChar = str.slice(0, 1).toUpperCase() + str.slice(1);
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

function priceFormat(num, thousandsSeparator = '.') {
    num = parseFloat(num);
    
    if (isNaN(num)) {
        return '0';
    }
    
    let parts = num.toFixed(2).split('.');
    let integer = parts[0];
    
    let formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator);
    
    return formatted;
}

const showMenu = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data)[0];
  console.log(
    "=============== " +
      separateCamelCase(category.toString()) +
      " ===============\n",
  );
  items.forEach((item, index) => {
    console.log(
      index + 1 + ". " + item.name + " : Rp." + (priceFormat(item.price)),
    );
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
  let show = true;
  let str = 0;
  let stp = 10;

  while (show) {
    showMenu(data, str, stp, categoryName);
    console.log(
      `[Info: Menampilkan ${str + 1}-${Math.min(stp, data.length)} dari ${data.length} item]`
    );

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
      const idx = verifyUserInput.menuItem(answer, data.length);
      const itemSelect = typeof idx === "number" ? data[idx] : undefined;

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

export { menuSelection };
