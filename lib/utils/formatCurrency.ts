export function formatEGP(amount: number, locale: "en" | "ar" = "en"): string {
  const formatted = amount.toLocaleString(locale === "ar" ? "ar-EG" : "en-EG");
  return locale === "ar" ? `${formatted} ج.م` : `EGP ${formatted}`;
}
