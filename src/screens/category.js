import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatCategoryLabel } from "../state/category.js";
import { displayBanner } from "../utils/display.js";

export async function categoryScreen() {
  console.clear();
  displayBanner();
  const choices = state.menu.map((menuData, index) => {
    const [category] = Object.keys(menuData);
    return {
      name: formatCategoryLabel(category),
      value: index,
    };
  });

  const categoryIndex = await select({
    message: "Choose your category menu:",
    choices: [...choices, new Separator(), { name: "Back", value: null }],
    pageSize: choices.length + 2,
    loop: false,
  });

  if (categoryIndex === null) {
    return { screen: "main", data: {}, message: "" };
  }

  return { screen: "item", data: { categoryIndex }, message: "" };
}
