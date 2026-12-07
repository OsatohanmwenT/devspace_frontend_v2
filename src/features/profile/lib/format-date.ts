function format(value: string | null, month: "short" | "long") {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString("en-US", { month, year: "numeric" });
}

export const formatMonth = (value: string | null) => format(value, "short");
export const formatLongMonth = (value: string | null) => format(value, "long");

// "Jan 2026 – Mar 2026", or one month when the span is within it.
export function formatRange(from: string | null, to: string | null) {
  const first = formatMonth(from);
  const last = formatMonth(to);
  if (!first || !last) return null;
  return first === last ? first : `${first} – ${last}`;
}
