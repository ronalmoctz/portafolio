// One date format for the whole journey: "SEP 2021 — DIC 2024". Months are "YYYY-MM" strings.
const MONTHS = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
};
type Lang = keyof typeof MONTHS;

const index = (month: string) => { const [y, m] = month.split("-").map(Number); return y * 12 + m - 1; };
const label = (i: number, lang: Lang) => `${MONTHS[lang][i % 12]} ${Math.floor(i / 12)}`.toUpperCase();
const nowIndex = (now: Date) => now.getFullYear() * 12 + now.getMonth();

/** "FEB 2026 — ACTUALIDAD" while the end month is still ahead of `now`. */
export function formatRange(start: string, end: string, lang: Lang, now = new Date()) {
  const e = index(end);
  return `${label(index(start), lang)} — ${e > nowIndex(now) ? (lang === "en" ? "PRESENT" : "ACTUALIDAD") : label(e, lang)}`;
}

const span = (months: number, lang: Lang) => {
  const y = Math.floor(months / 12), m = months % 12;
  const words = lang === "en" ? [["year", "years"], ["month", "months"]] : [["año", "años"], ["mes", "meses"]];
  return [y && `${y} ${words[0][+(y > 1)]}`, m && `${m} ${words[1][+(m > 1)]}`].filter(Boolean).join(" ") || (lang === "en" ? "1 month" : "1 mes");
};

/** Inclusive length so far ("6 meses") and, after graduation, the gap since it ("11 meses tras egresar"). */
export function describeRange(start: string, end: string, graduation: string, lang: Lang, now = new Date()) {
  const s = index(start), e = Math.min(index(end), nowIndex(now));
  const parts = [span(Math.max(e - s + 1, 1), lang)];
  const gap = s - index(graduation);
  if (gap > 0) parts.push(`${span(gap, lang)} ${lang === "en" ? "after graduating" : "tras egresar"}`);
  return parts.join(" · ").toUpperCase();
}
