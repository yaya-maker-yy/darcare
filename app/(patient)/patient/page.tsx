"use client";

import { useRouter } from "next/navigation";
import { Bell, Globe } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useAuthStore } from "@/lib/store/auth";
import { useLocaleStore } from "@/lib/store/locale";
import { serviceCategories } from "@/lib/mock/services";
import { providers } from "@/lib/mock/providers";
import { mockBookings } from "@/lib/mock/bookings";
import SearchBar from "@/components/ui/SearchBar";
import ServiceCard from "@/components/ui/ServiceCard";
import ProviderCard from "@/components/ui/ProviderCard";

export default function PatientHome() {
  const { t, locale } = useTranslation();
  const { toggleLocale } = useLocaleStore();
  const { user } = useAuthStore();
  const router = useRouter();

  const userName = locale === "ar" ? user.nameAr : user.name;
  const activeBooking = mockBookings.find((b) => b.status === "active");
  const recentProviders = providers.slice(0, 4);

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {/* Top bar: greeting + notification + language toggle */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{t("home.greeting")} 👋</p>
          <h1 className="text-xl font-bold text-slate-900">{userName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 active:bg-slate-100"
            aria-label="Toggle language"
          >
            <Globe className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 active:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>
        </div>
      </div>

      {/* Search */}
      <SearchBar placeholder={t("common.search")} />

      {/* Our Services */}
      <section>
        <h2 className="mb-3 text-base font-bold text-slate-900">
          {t("home.our_services")}
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {serviceCategories.map((cat) => (
            <ServiceCard
              key={cat.id}
              icon={cat.icon}
              nameEn={cat.nameEn}
              nameAr={cat.nameAr}
              descEn={cat.descEn}
              descAr={cat.descAr}
              color={cat.color}
              isAvailable={cat.isAvailable}
              locale={locale}
              onClick={() => router.push(`/patient/services/${cat.id}`)}
            />
          ))}
        </div>
      </section>

      {/* Active booking banner */}
      {activeBooking && (
        <button
          type="button"
          onClick={() => router.push("/patient/tracking")}
          className="w-full rounded-2xl bg-gradient-to-r from-brand-600 to-brand-800 p-4 text-start text-white transition-shadow hover:shadow-lg active:scale-[0.98]"
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
            {t("home.active_visit")}
          </p>
          <p className="mt-1 text-sm font-bold">
            {locale === "ar"
              ? activeBooking.serviceNameAr
              : activeBooking.serviceNameEn}
          </p>
          <p className="text-xs text-white/80">
            {locale === "ar"
              ? activeBooking.providerNameAr
              : activeBooking.providerNameEn}
          </p>
          <p className="mt-2 text-xs font-semibold text-amber-300">
            {t("home.tap_to_track")} &rarr;
          </p>
        </button>
      )}

      {/* Recent Providers */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            {t("home.recent_providers")}
          </h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {recentProviders.map((provider) => (
            <div key={provider.id} className="min-w-[280px] shrink-0">
              <ProviderCard
                provider={provider}
                locale={locale}
                onClick={() => router.push(`/patient/provider/${provider.id}`)}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
