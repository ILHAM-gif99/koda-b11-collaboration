import { TZDate } from "@date-fns/tz";
import { format } from "date-fns/fp";

export function formatRupiah(num) {
  return `Rp.${num.toLocaleString("id-ID")}`;
}

export function dateTimeFormat(str) {
  const date = new TZDate(str, "Asia/Jakarta");
  const hour = format("EEEE, dd MMMM yyyy HH:mm")(date);
  return hour;
}
