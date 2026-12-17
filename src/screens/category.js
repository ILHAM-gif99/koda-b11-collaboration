import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatCategoryLabel } from "../state/category.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

export async function categoryScreen(data) {
  console.clear();
  displayBanner();
  cartBanner();

  if (data?.message) {
    console.log(`\n${data.message}`);
  }

  const choices = state.menu.map((menuData, index) => {
    const [category] = Object.keys(menuData);
    return {
      name: formatCategoryLabel(category),
      value: index,
    };
  });

  const categoryIndex = await select({
    message: "Choose your category menu:",
    choices: [
      { name: "Today's recommendation", value: "recommendation" },
      ...choices,
      new Separator(),
      { name: "Back", value: null },
    ],
    pageSize: choices.length + 4,
    loop: false,
  });

  if (categoryIndex === null) {
    return { screen: "main", data: {}, message: "" };
  }

  if (categoryIndex === "recommendation") {
    return { screen: "recommendation", data: {}, message: "" };
  }

  return { screen: "item", data: { categoryIndex }, message: "" };
}
