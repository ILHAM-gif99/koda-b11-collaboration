import { number, select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";
import { updateItemQuantity } from "../state/cart.js";

export async function editCartQuantity() {
  const answer = await select({
    message: "Which item do you want to edit?:",
    choices: [
      ...state.cart.map((entry) => {
        return {
          name: `${entry.menu.name}. x ${entry.jumlah} = ${formatRupiah(entry.subtotal)}`,
          value: entry,
        };
      }),
      new Separator(),
      { name: "Back", value: "back" },
    ],
  });

  if (answer === "back") {
    return;
  }

  const newQuantity = await number({
    message: `Enter new quantity for ${answer.menu.name} (0 to remove): `,
    min: 0,
    step: 1,
  });

  updateItemQuantity(answer, newQuantity);
}
