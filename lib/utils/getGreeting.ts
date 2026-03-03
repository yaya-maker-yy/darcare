export function getGreeting(locale: "en" | "ar"): string {
  const hour = new Date().getHours();
  if (hour < 12) return locale === "ar" ? "صباح الخير" : "Good morning";
  if (hour < 18) return locale === "ar" ? "مساء الخير" : "Good afternoon";
  return locale === "ar" ? "مساء الخير" : "Good evening";
}
