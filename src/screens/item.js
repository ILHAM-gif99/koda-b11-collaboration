import { select, number, input, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addItem } from "../state/cart.js";
import { formatRupiah } from "../utils/format.js";
import { separateCamelCase } from "../state/item.js";
import { displayBanner } from "../utils/display.js";

export async function itemScreen(data) {
  const category = state.menu[data.categoryIndex];
  const [categoryName] = Object.keys(category);
  const items = Object.values(category)[0];

  displayBanner();

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const itemIndex = await select({
    message: `Choose a menu from ${separateCamelCase(categoryName)}:`,
    choices: [
      ...items.map((item, index) => ({
        name: `${item.name} - ${formatRupiah(item.price)}`,
        value: index,
      })),
      new Separator(),
      { name: "Back", value: null },
    ],
    pageSize: items.length + 2,
    loop: false,
  });

  if (itemIndex === null) {
    return { screen: "category", data: {}, message: "" };
  }

  const item = items[itemIndex];
  const quantity = await number({
    message: `How many ${item.name} do you want to order : `,
    min: 1,
    step: 1,
  });
  const note = await input({
    message: "Add a note (optional):",
    default: "",
  });

  addItem(item, quantity, note);

  return {
    screen: "item",
    data: { categoryIndex: data.categoryIndex },
    message: `[+] ${quantity}x ${item.name} added to cart.`,
  };
}
