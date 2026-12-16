import { select, number, input, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addItem } from "../state/cart.js";
import { formatRupiah } from "../utils/format.js";
import { separateCamelCase } from "../state/item.js";
import { removeComboFromMenu } from "../state/analytics.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

// Combo entries list what they contain, so print them like the cart instead of as plain choices.
function printCombos(items) {
  const title = "COMBO PILIHAN";
  const innerWidth = 63;
  const boxLine = (text) => console.log(` │ ${text.padEnd(innerWidth)} │`);

  console.log("");
  console.log(` ┌${"─".repeat(65)}┐`);
  boxLine(title.padStart(Math.floor((innerWidth + title.length) / 2)));
  console.log(` ├${"─".repeat(65)}┤`);
  items.forEach((combo, index) => {
    const heading = `${index + 1}. ${combo.name}`;
    const shownHeading =
      heading.length > 41 ? `${heading.slice(0, 38)}...` : heading;
    boxLine(
      `${shownHeading.padEnd(41)}${formatRupiah(combo.price).padStart(innerWidth - 41)}`,
    );
    (combo.details ?? []).forEach(({ name, quantity }) => {
      boxLine(`     ${quantity}x ${name}`);
    });
  });
  console.log(` └${"─".repeat(65)}┘`);
  console.log("");
}

export async function itemScreen(data) {
  const category = state.menu[data.categoryIndex];
  const [categoryName] = Object.keys(category);
  const items = Object.values(category)[0];
  const isComboCategory = categoryName === "comboPilihan";

  displayBanner();
  cartBanner();

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  if (isComboCategory) {
    printCombos(items);
  }

  const itemIndex = await select({
    message: `Choose a menu from ${separateCamelCase(categoryName)}:`,
    choices: [
      ...items.map((item, index) => ({
        name: `${item.name} - ${formatRupiah(item.price)}`,
        value: index,
      })),
      new Separator(),
      ...(isComboCategory ? [{ name: "Delete a combo", value: "delete" }] : []),
      { name: "Main Menu", value: "main" },
      { name: "Back", value: "back" },
    ],
    pageSize: items.length + (isComboCategory ? 4 : 3),
    loop: false,
  });

  if (itemIndex === "main") {
    return { screen: "main", data: {}, message: "" };
  }

  if (itemIndex === "back") {
    return { screen: "category", data: {}, message: "" };
  }

  if (itemIndex === "delete") {
    const comboName = await select({
      message: "Choose a combo to delete:",
      choices: [
        ...items.map((combo) => ({
          name: `${combo.name} - ${formatRupiah(combo.price)}`,
          value: combo.name,
        })),
        new Separator(),
        { name: "Cancel", value: null },
      ],
    });

    if (comboName === null) {
      return {
        screen: "item",
        data: { categoryIndex: data.categoryIndex },
        message: "",
      };
    }

    const result = removeComboFromMenu(comboName);
    if (!result.removed) {
      return {
        screen: "item",
        data: { categoryIndex: data.categoryIndex },
        message: `[!] "${comboName}" not found in Combo Pilihan.`,
      };
    }

    if (result.isCategoryEmpty) {
      return {
        screen: "category",
        data: {},
        message: `[-] "${comboName}" deleted. Combo Pilihan is now empty.`,
      };
    }

    return {
      screen: "item",
      data: { categoryIndex: data.categoryIndex },
      message: `[-] "${comboName}" deleted from Combo Pilihan.`,
    };
  }

  const item = items[itemIndex];
  const quantity = await number({
    message: `How many ${item.name} do you want to order : `,
    min: 1,
    step: 1,
    required: true,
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
