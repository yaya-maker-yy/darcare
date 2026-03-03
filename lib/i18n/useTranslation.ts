"use client";
import { useLocaleStore } from "@/lib/store/locale";
import en from "./dictionaries/en.json";
import ar from "./dictionaries/ar.json";

type Dictionary = Record<string, unknown>;
const dictionaries: Record<string, Dictionary> = { en, ar };

function getNestedValue(obj: Dictionary, path: string): string | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current === null || current === undefined || typeof current !== "object") {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : undefined;
}

export function useTranslation() {
  const { locale, dir } = useLocaleStore();

  const t = (key: string, params?: Record<string, string | number>): string => {
    const value = getNestedValue(dictionaries[locale], key);
    if (!value) return key;
    if (!params) return value;
    return Object.entries(params).reduce(
      (str, [k, v]) => str.replace(`{${k}}`, String(v)),
      value
    );
  };

  return { t, locale, dir, isRTL: dir === "rtl" };
}
