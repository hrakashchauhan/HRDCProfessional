/** Date/number formatting helpers (en-IN). Seed dates are fixed ISO strings. */

export function formatEventDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function eventDay(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit" });
}

export function eventMonth(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { month: "short" }).toUpperCase();
}

export function formatArticleDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
