import { input, select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import {
  getMostSoldItems,
  getSessionRevenue,
  getFrequentPairs,
  getComboRecommendations,
  addComboToMenu,
} from "../state/analytics.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";
import { formatRupiah } from "../utils/format.js";

// " │ " + innerWidth chars + " │" lines up with the 65-dash borders of checkout and cart.
const innerWidth = 63;
const labelWidth = 37;

const fit = (text, width) =>
  text.length > width ? `${text.slice(0, width - 3)}...` : text.padEnd(width);

const boxLine = (text) => console.log(` │ ${text.padEnd(innerWidth)} │`);
const border = (left, right) =>
  console.log(` ${left}${"─".repeat(65)}${right}`);
const centered = (title) =>
  title.padStart(Math.floor((innerWidth + title.length) / 2));

const topBorder = (title) => {
  border("┌", "┐");
  boxLine(centered(title));
  border("├", "┤");
};
const divider = () => border("├", "┤");
const bottomBorder = () => border("└", "┘");

const valueRow = (label, value) =>
  boxLine(`${label.padEnd(17)}${String(value).padStart(innerWidth - 17)}`);

const orderText = (count) => `${count} order${count === 1 ? "" : "s"}`;

function printDashboard(revenue, topItems, pairs) {
  topBorder("SESSION ANALYTICS DASHBOARD");

  boxLine("SESSION REVENUE");
  valueRow("Transactions  :", revenue.transactions);
  valueRow("Gross Sales   :", formatRupiah(revenue.gross));
  if (revenue.discount > 0) {
    valueRow("Discount      :", `-${formatRupiah(revenue.discount)}`);
  }
  valueRow("PB1 Tax (10%) :", formatRupiah(revenue.tax));
  valueRow("Net Revenue   :", formatRupiah(revenue.net));
  divider();

  boxLine("MOST SOLD ITEMS");
  if (topItems.length === 0) {
    boxLine("No transactions yet in this session.");
  } else {
    topItems.forEach(({ name, quantity, revenue: itemRevenue }, index) => {
      const label = fit(`${index + 1}. ${name}`, labelWidth);
      const amount = formatRupiah(itemRevenue).padStart(
        innerWidth - labelWidth - 9,
      );
      boxLine(`${label}${`${quantity}x`.padStart(7)}  ${amount}`);
    });
  }
  divider();

  boxLine("FREQUENTLY BOUGHT TOGETHER");
  if (pairs.length === 0) {
    boxLine(
      state.history.length === 0
        ? "No transactions yet in this session."
        : "Not enough multi-item orders yet.",
    );
  } else {
    pairs.forEach(({ a, b, count }, index) => {
      const label = fit(`${index + 1}. ${a} + ${b}`, labelWidth);
      boxLine(`${label}${orderText(count).padStart(innerWidth - labelWidth)}`);
    });
  }
  bottomBorder();
}

function printCombos(combos) {
  console.log("");
  topBorder("COMBO RECOMMENDATIONS");
  combos.forEach(({ items, count, confidence, price, details }, index) => {
    const label = fit(`${index + 1}. ${items.join(" + ")}`, labelWidth);
    const priceText = formatRupiah(price).padStart(15);
    const stats = `${count}x ${confidence}%`.padStart(
      innerWidth - labelWidth - 16,
    );
    boxLine(`${label}${priceText} ${stats}`);
    details.forEach(({ name, quantity }) => {
      boxLine(`     ${quantity}x ${name}`);
    });
  });
  bottomBorder();
}

export async function analyticsScreen(data = {}) {
  displayBanner();
  cartBanner();

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const revenue = getSessionRevenue();
  const topItems = getMostSoldItems().slice(0, 5);
  const pairs = getFrequentPairs().slice(0, 5);
  const hasPairs = pairs.length > 0;

  printDashboard(revenue, topItems, pairs);

  const choice = await select({
    message: "Choose option:",
    choices: [
      {
        name: "Generate Combo Menu",
        value: "generate",
        disabled: hasPairs ? false : "(need multi-item orders first)",
      },
      new Separator(),
      { name: "Back to Main Menu", value: "main" },
    ],
  });

  if (choice === "main") {
    return { screen: "main", data: {}, message: "" };
  }

  const combos = getComboRecommendations();
  if (combos.length === 0) {
    return {
      screen: "analytics",
      data: {},
      message:
        "[!] No combo generated. A combo needs a pair bought together in 2+ orders.",
    };
  }

  printCombos(combos);

  const comboIndex = await select({
    message: "Pick a combo to add to Combo Pilihan:",
    choices: [
      ...combos.map((combo, index) => ({
        name: `${combo.items.join(" + ")} - ${formatRupiah(combo.price)}`,
        value: index,
      })),
      new Separator(),
      { name: "Cancel", value: null },
    ],
  });

  if (comboIndex === null) {
    return { screen: "analytics", data: {}, message: "" };
  }

  const selectedCombo = combos[comboIndex];
  const comboName = await input({
    message: "Enter a name for this combo:",
    validate: (value) => (value.trim() ? true : "Combo name cannot be empty."),
  });

  const result = addComboToMenu(comboName, selectedCombo);
  const name = result.item ? result.item.name : comboName.trim();

  return {
    screen: "analytics",
    data: {},
    message: result.added
      ? `[+] "${name}" added to Combo Pilihan.`
      : `[!] "${name}" is already in Combo Pilihan.`,
  };
}
