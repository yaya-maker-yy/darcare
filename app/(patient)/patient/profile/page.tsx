"use client";

import { useRouter } from "next/navigation";
import {
  MapPin,
  Users,
  FileText,
  CreditCard,
  Shield,
  Bell,
  HelpCircle,
  Lock,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useAuthStore } from "@/lib/store/auth";
import { useLocaleStore } from "@/lib/store/locale";
import { cn } from "@/lib/utils/cn";
import Avatar from "@/components/ui/Avatar";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  href?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { t, locale, isRTL } = useTranslation();
  const { user, logout } = useAuthStore();
  const { toggleLocale } = useLocaleStore();

  const userName = locale === "ar" ? user.nameAr : user.name;
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const menuItems: MenuItem[] = [
    { icon: MapPin, label: t("profile_page.addresses") },
    { icon: Users, label: t("profile_page.family") },
    { icon: FileText, label: t("profile_page.medical") },
    { icon: CreditCard, label: t("profile_page.payments") },
    { icon: Shield, label: t("profile_page.insurance") },
    { icon: Bell, label: t("profile_page.notifications") },
    { icon: HelpCircle, label: t("profile_page.help") },
    { icon: Lock, label: t("profile_page.privacy") },
  ];

  const handleSignOut = () => {
    logout();
    router.push("/patient/onboarding");
  };

  return (
    <div className="flex flex-col">
      {/* Blue header area */}
      <div className="bg-gradient-to-b from-brand-600 to-brand-700 px-4 pb-8 pt-6">
        <h1 className="mb-4 text-base font-semibold text-white">
          {t("profile_page.title")}
        </h1>
        <div className="flex items-center gap-4">
          <Avatar
            initials={user.initials}
            color="#ffffff"
            size="lg"
            className="text-brand-600"
          />
          <div>
            <p className="text-lg font-bold text-white">{userName}</p>
            <p className="text-sm text-white/70">{user.email}</p>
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
            <Globe className="h-5 w-5 text-brand-500" />
            <span className="text-sm font-medium text-slate-900">
              {t("profile_page.language")}
            </span>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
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
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 active:bg-red-100"
        >
          <LogOut className="h-4 w-4" />
          {t("profile_page.sign_out")}
        </button>
      </div>
    </div>
  );
}
