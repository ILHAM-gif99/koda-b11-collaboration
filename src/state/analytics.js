import { state } from "./index.js";

const comboCategoryKey = "comboPilihan";
const pairSeparator = "||";

const byName = (a, b) => a.localeCompare(b);

const getBaskets = (history) =>
  history.map((trx) => new Set((trx.items ?? []).map((item) => item.name)));

const countItemsPerBasket = (baskets) => {
  const counts = new Map();
  baskets.forEach((basket) => {
    basket.forEach((name) => {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
  });
  return counts;
};

const countBasketsWith = (baskets, names) =>
  baskets.filter((basket) => names.every((name) => basket.has(name))).length;

const getMenuItems = (menu) => {
  if (!Array.isArray(menu)) {
    return [];
  }
  return menu.flatMap((categoryObj) => Object.values(categoryObj).flat());
};

// Prefer the current menu price, fall back to the latest price seen in history.
const findItemPrice = (name, history, menu) => {
  const menuItem = getMenuItems(menu).find((item) => item.name === name);
  if (menuItem) {
    return menuItem.price;
  }

  for (let i = history.length - 1; i >= 0; i--) {
    const line = (history[i].items ?? []).find((item) => item.name === name);
    if (line) {
      return line.price;
    }
  }
  return 0;
};

// The most common amount in the given orders; a tie goes to the smaller amount.
const getTypicalAmount = (amounts) => {
  const frequency = new Map();
  amounts.forEach((amount) => {
    frequency.set(amount, (frequency.get(amount) ?? 0) + 1);
  });
  return [...frequency.entries()].sort(
    (x, y) => y[1] - x[1] || x[0] - y[0],
  )[0][0];
};

export function getMostSoldItems(history = state.history) {
  const totals = new Map();

  history.forEach((trx) => {
    (trx.items ?? []).forEach(({ name, price, amount }) => {
      const current = totals.get(name) ?? { name, quantity: 0, revenue: 0 };
      current.quantity += amount;
      current.revenue += price * amount;
      totals.set(name, current);
    });
  });

  return [...totals.values()].sort(
    (a, b) =>
      b.quantity - a.quantity ||
      b.revenue - a.revenue ||
      byName(a.name, b.name),
  );
}

export function getSessionRevenue(history = state.history) {
  return history.reduce(
    (sum, trx) => ({
      transactions: sum.transactions + 1,
      gross: sum.gross + (trx.subtotal ?? 0),
      discount: sum.discount + (trx.discount ?? 0),
      tax: sum.tax + (trx.tax ?? 0),
      net: sum.net + (trx.total ?? 0),
    }),
    { transactions: 0, gross: 0, discount: 0, tax: 0, net: 0 },
  );
}

export function getFrequentPairs(history = state.history) {
  const pairs = new Map();

  getBaskets(history).forEach((basket) => {
    const names = [...basket].sort(byName);

    for (let i = 0; i < names.length; i++) {
      for (let j = i + 1; j < names.length; j++) {
        const key = `${names[i]}${pairSeparator}${names[j]}`;
        const current = pairs.get(key) ?? {
          a: names[i],
          b: names[j],
          count: 0,
        };
        current.count += 1;
        pairs.set(key, current);
      }
    }
  });

  return [...pairs.values()].sort(
    (x, y) => y.count - x.count || byName(x.a, y.a) || byName(x.b, y.b),
  );
}

export function getComboRecommendations(
  history = state.history,
  minCount = 2,
  menu = state.menu,
) {
  const baskets = getBaskets(history);
  const itemCounts = countItemsPerBasket(baskets);
  const qualifying = getFrequentPairs(history).filter(
    (pair) => pair.count >= minCount,
  );
  const candidates = [
    ...new Set(qualifying.flatMap((pair) => [pair.a, pair.b])),
  ].sort(byName);

  const combos = new Map();

  qualifying.forEach((pair) => {
    let items = [pair.a, pair.b];
    let count = pair.count;

    // Greedy extension: add the third item that co-occurs most with this pair.
    let best = null;
    candidates
      .filter((name) => !items.includes(name))
      .forEach((name) => {
        const together = countBasketsWith(baskets, [...items, name]);
        if (together >= minCount && (!best || together > best.count)) {
          best = { name, count: together };
        }
      });

    if (best) {
      items = [...items, best.name].sort(byName);
      count = best.count;
    }

    combos.set(items.join(pairSeparator), { items, count });
  });

  return [...combos.values()]
    .sort(
      (x, y) =>
        y.count - x.count ||
        y.items.length - x.items.length ||
        byName(x.items.join(), y.items.join()),
    )
    .slice(0, 3)
    .map(({ items, count }) => {
      const matchingTrx = history.filter((_, index) =>
        items.every((name) => baskets[index].has(name)),
      );
      // Typical quantity of each item, taken from the orders that form this combo.
      const details = items.map((name) => ({
        name,
        quantity: getTypicalAmount(
          matchingTrx.map((trx) =>
            (trx.items ?? []).reduce(
              (total, item) =>
                item.name === name ? total + item.amount : total,
              0,
            ),
          ),
        ),
        price: findItemPrice(name, history, menu),
      }));
      const smallestItemCount = Math.min(
        ...items.map((name) => itemCounts.get(name)),
      );
      return {
        items,
        count,
        confidence: Math.round((count / smallestItemCount) * 100),
        details,
        price: details.reduce(
          (total, detail) => total + detail.price * detail.quantity,
          0,
        ),
      };
    });
}

export function addComboToMenu(comboName, combo, menu = state.menu) {
  const name = String(comboName ?? "").trim();
  if (!name) {
    return { added: false, reason: "empty_name" };
  }

  // Cart merges lines by name, so a combo must not reuse any existing menu name.
  const lowerName = name.toLowerCase();
  const isTaken = getMenuItems(menu).some(
    (item) => item.name.toLowerCase() === lowerName,
  );
  if (isTaken) {
    return { added: false, reason: "already_exists" };
  }

  let category = menu.find((categoryObj) => comboCategoryKey in categoryObj);
  if (!category) {
    category = { [comboCategoryKey]: [] };
    menu.push(category);
  }

  // combo is the picked recommendation: { price, details: [{ name, quantity }] }.
  const item = {
    name,
    price: combo.price,
    details: (combo.details ?? []).map(({ name: itemName, quantity }) => ({
      name: itemName,
      quantity,
    })),
  };
  category[comboCategoryKey].push(item);
  return { added: true, item };
}

export function removeComboFromMenu(comboName, menu = state.menu) {
  const categoryIndex = menu.findIndex(
    (categoryObj) => comboCategoryKey in categoryObj,
  );
  if (categoryIndex === -1) {
    return { removed: false };
  }

  const combos = menu[categoryIndex][comboCategoryKey];
  const itemIndex = combos.findIndex((item) => item.name === comboName);
  if (itemIndex === -1) {
    return { removed: false };
  }

  combos.splice(itemIndex, 1);

  const isCategoryEmpty = combos.length === 0;
  if (isCategoryEmpty) {
    menu.splice(categoryIndex, 1);
  }
  return { removed: true, isCategoryEmpty };
}
