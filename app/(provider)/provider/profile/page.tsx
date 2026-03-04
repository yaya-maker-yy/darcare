"use client";

import { useRouter } from "next/navigation";
import {
  Award,
  Calendar,
  FileText,
  CreditCard,
  Bell,
  HelpCircle,
  Lock,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Globe,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useLocaleStore } from "@/lib/store/locale";
import { cn } from "@/lib/utils/cn";
import Avatar from "@/components/ui/Avatar";

interface MenuItem {
  icon: LucideIcon;
  label: string;
}

export default function ProviderProfilePage() {
  const router = useRouter();
  const { t, locale, isRTL } = useTranslation();
  const { toggleLocale } = useLocaleStore();

  const providerName = locale === "ar" ? "سارة أحمد" : "Sarah Ahmed";
  const role = locale === "ar" ? "ممرضة مسجلة" : "Registered Nurse";
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const menuItems: MenuItem[] = [
    { icon: Award, label: t("provider_profile.credentials") },
    { icon: Calendar, label: t("provider_profile.availability") },
    { icon: FileText, label: t("provider_profile.documents") },
    { icon: CreditCard, label: t("provider_profile.payments") },
    { icon: Bell, label: t("provider_profile.notifications") },
    { icon: HelpCircle, label: t("provider_profile.help") },
    { icon: Lock, label: t("provider_profile.privacy") },
  ];

  return (
    <div className="flex flex-col">
      {/* Indigo header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 px-5 pb-8 pt-6">
        <h1 className="mb-4 text-base font-semibold text-white">
          {t("provider_profile.title")}
        </h1>
        <div className="flex items-center gap-4">
          <Avatar initials="SA" size="lg" color="#818CF8" />
          <div>
            <p className="text-lg font-bold text-white">{providerName}</p>
            <p className="text-sm text-white/70">{role}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/10 px-3 py-2.5 text-center">
            <p className="text-lg font-bold text-white">312</p>
            <p className="text-[11px] text-indigo-200">
              {t("provider_profile.completed_visits")}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-2.5 text-center">
            <p className="text-lg font-bold text-white">3</p>
            <p className="text-[11px] text-indigo-200">
              {t("provider_profile.years_exp")}
            </p>
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-2.5 text-center">
            <div className="flex items-center justify-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <p className="text-lg font-bold text-white">4.9</p>
            </div>
            <p className="text-[11px] text-indigo-200">
              {t("provider_profile.rating")}
            </p>
          </div>
        </div>
      </div>

      {/* Language toggle */}
      <div className="px-4 py-4">
        <button
          type="button"
          onClick={toggleLocale}
          className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:bg-slate-50"
        >
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-indigo-500" />
            <span className="text-sm font-medium text-slate-900">
              {t("provider_profile.language")}
            </span>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            {locale === "ar" ? "العربية" : "English"}
          </span>
        </button>
      </div>

      {/* Menu items */}
      <div className="px-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {menuItems.map((item, index) => (
            <button
              key={index}
              type="button"
              className={cn(
                "flex w-full items-center gap-3 px-4 py-3.5 text-start transition-colors hover:bg-slate-50 active:bg-slate-100",
                index < menuItems.length - 1 && "border-b border-slate-100"
              )}
            >
              <item.icon className="h-5 w-5 text-slate-400" />
              <span className="flex-1 text-sm font-medium text-slate-900">
                {item.label}
              </span>
              <ChevronIcon className="h-4 w-4 text-slate-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <div className="px-4 py-6">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 active:bg-red-100"
        >
          <LogOut className="h-4 w-4" />
          {t("provider_profile.sign_out")}
        </button>
      </div>
    </div>
  );
}
