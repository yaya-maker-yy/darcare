"use client";
import { create } from "zustand";

interface LocaleState {
  locale: "en" | "ar";
  dir: "ltr" | "rtl";
  toggleLocale: () => void;
  setLocale: (locale: "en" | "ar") => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: "en",
  dir: "ltr",
  toggleLocale: () =>
    set((state) => ({
      locale: state.locale === "en" ? "ar" : "en",
      dir: state.locale === "en" ? "rtl" : "ltr",
    })),
  setLocale: (locale) =>
    set({ locale, dir: locale === "ar" ? "rtl" : "ltr" }),
}));
