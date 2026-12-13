import verifyUserInput from "../utils/verification.js";
import { cartItems } from "../data/items.js";
// import { menuCategories } from "../data/items.js";

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.menu.name === obj.name);
  if (exist) {
    const idxCart = cartItems.findIndex((item) => item.menu.name === obj.name);
    cartItems[idxCart].jumlah += quantity;
  } else {
    const newObj = {};
    newObj.menu = obj;
    newObj.jumlah = quantity;
    newObj.subtotal = obj.price * quantity;
    cartItems.push(newObj);
  }
};

const showMenu = (data) => {
  const [categoryMenu] = Object.keys(data);
  const [items] = Object.values(data);
  console.log(`===============   ${categoryMenu}  ===============\n`);
  items.forEach((item, index) => {
    console.log(
      `${index + 1}.   ${item.name}  : Rp.${item.price.toLocaleString("id-ID")}`,
    );
  });
  console.log("\n=============================================");
  console.log("Ketik 'keluar' untuk kembali ke main menu\n");
  // console.log(items)
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data, userAnswer) => {
  let show = true;

  while (show) {
    let yn = true;
    showMenu(data);
    const [item] = Object.values(data);
    const answer = await userAnswer("Pilih menu pilihan anda : ");
    if (answer === "keluar") {
      show = false;
    } else {
      const itemSelect = item[verifyUserInput.menuItem(answer, data.length)];
      if (itemSelect) {
        const quan = await verifyUserInput.quantiy(userAnswer);
        if (quan) {
          addToCart(itemSelect, quan);
          console.log("Menu successfully added to cart!");
          while (yn) {
            const cont = (
              await userAnswer("Do you want add another menu ? (y/n) : ")
            )
              .trim()
              .toLowerCase();
            if (cont === "y") {
              yn = false;
            } else if (cont === "n") {
              show = false;
              yn = false;
            } else {
              console.log("Your input is incorrect (enter only 'y' or 'n')");
            }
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

const categories = async (data, userAnswer) => {
  let show = true;

  while (show) {
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    data.forEach((menuData, index) => {
      const [category] = Object.keys(menuData);
      console.log(`${index + 1}. ${category}`);
    });
    console.log(" │   0. Keluar          │");
    console.log("  ====================== \n");

    const answer = parseInt(await userAnswer("Pilih kategori: "));
    switch (answer) {
      case 1:
        await menuSelection(data[0], userAnswer);
        break;
      case 2:
        await menuSelection(data[1], userAnswer);
        break;
      case 3:
        await menuSelection(data[2], userAnswer);
        break;
      case 4:
        await menuSelection(data[3], userAnswer);
        break;
      case 5:
        await menuSelection(data[4], userAnswer);
        break;
      case 6:
        await menuSelection(data[5], userAnswer);
        break;
      case 7:
        await menuSelection(data[6], userAnswer);
        break;
      case 8:
        await menuSelection(data[7], userAnswer);
        break;
      case 0:
        show = false;
        break;
      default:
        console.log("input tidak diterima");
        break;
    }
  }
};

export { menuSelection, categories };
