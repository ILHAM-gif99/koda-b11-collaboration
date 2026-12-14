import { state } from "./index.js";

export function addHistory(trx) {
  state.history.push(trx);
}
