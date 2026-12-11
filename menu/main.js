import verifyUserInput from "../utils/verification.js";
import { cartItems } from "../data/items.js";
import { separateWords } from "../index.js";

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.menu.name === obj.name);
  if (exist) {
    exist.menu.jumlah += quantity;
    exist.subtotal += quantity * exist.menu.price
  } else {
    const newObj = {}
    newObj.menu = obj
    newObj.jumlah = quantity
    newObj.subtotal = obj.price * quantity
    cartItems.push(newObj);
  }
};

const showMenu = (data) => {
  const [categoryName] = Object.keys(data);
  const [items] = Object.values(data);
  
  console.log(`=============== ${  categoryName  } ===============\n`);
  items.forEach((item, index) => {
    console.log(`${index + 1  }. ${  item.name  } : ${  item.price}`);
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data, userAnswer) => {
  let show = true;

  while (show) {
    showMenu(data);
    const [item]=Object.values(data)
    const answer = await userAnswer("Pilih menu pilihan anda : ")
    if (answer == "keluar") {
      show = false;
    } else {
      const itemSelect = item[verifyUserInput.menuItem(answer, data.length)-1];
      if (itemSelect) {
        const quan = await verifyUserInput.quantiy(userAnswer)
        if (quan) {
          addToCart(itemSelect, quan);
          console.log("Berhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Apakah ingin lanjut berbelanja ? (ya/tidak) : ")
          )
            .trim()
            .toLowerCase();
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
    console.clear();
  }
};

const categories = async(menuCategories,prompt,ask)=>{
let loopCat = true
do {
  console.log("\n=== KATEGORI MENU ===");
    menuCategories.forEach((catObj, index) => {
    const catName = Object.keys(catObj)[0];
    console.log(`${index+1}. ${  separateWords(catName)}`)
  });

  const catChoice = Number(await prompt("Pilih kategori (nomor): "));
  const selectedCatObj = menuCategories[catChoice - 1];

  if (selectedCatObj) {
    loopCat = false;
    await menuSelection(selectedCatObj, ask);
  } else {
    console.log("Kategori tidak tersedia!");
  }
} while (loopCat == true)
}

export { menuSelection, categories };
