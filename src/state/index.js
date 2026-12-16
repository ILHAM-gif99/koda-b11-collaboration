import seedHistory from "./seedHistory.json" with { type: "json" };

const initialHistory = structuredClone(seedHistory);

export const state = {
  menu: [],
  cart: [],
  history: initialHistory,
};
