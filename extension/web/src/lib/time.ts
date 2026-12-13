// Dates on this device's clock (Marinara keeps no time zone of its own).
function dayKey(ts: number): string {
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts));
}

/** Today as 'YYYY-MM-DD'. */
export function todayKey(): string {
  return dayKey(Date.now());
}
