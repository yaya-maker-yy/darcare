"use client";

import { useParams, useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useBookingStore } from "@/lib/store/booking";
import { serviceCategories, nursingTiers } from "@/lib/mock/services";
import { getProvidersByCategory } from "@/lib/mock/providers";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProviderCard from "@/components/ui/ProviderCard";
import { formatEGP } from "@/lib/utils/formatCurrency";

export default function ServiceCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useTranslation();
  const { setCategory, setTier } = useBookingStore();

  const categoryId = params.category as string;
  const category = serviceCategories.find((c) => c.id === categoryId);
  const categoryName = category
    ? locale === "ar"
      ? category.nameAr
      : category.nameEn
    : categoryId;

  const isNursing = categoryId === "nursing";
  const categoryProviders = getProvidersByCategory(categoryId);

  const handleTierClick = (tier: number) => {
    setCategory(categoryId);
    setTier(tier);
    router.push("/patient/booking");
  };

  const handleProviderClick = (providerId: string) => {
    router.push(`/patient/provider/${providerId}`);
  };

  return (
    <div className="flex flex-col">
      <Header
        title={category?.nameEn ?? categoryId}
        titleAr={category?.nameAr}
        showBack
        onBack={() => router.back()}
        locale={locale}
      />

      <div className="flex flex-col gap-4 px-4 py-4">
        {isNursing ? (
          /* Nursing: show tiers */
          nursingTiers.map((tier) => {
            const name = locale === "ar" ? tier.nameAr : tier.nameEn;
            const desc = locale === "ar" ? tier.descAr : tier.descEn;
            const time = locale === "ar" ? tier.timeAr : tier.timeEn;
            const tag = locale === "ar" ? tier.tagAr : tier.tagEn;

            return (
              <button
                key={tier.tier}
                type="button"
                onClick={() => handleTierClick(tier.tier)}
                className="w-full text-start"
              >
                <Card accentColor={tier.color} className="transition-shadow hover:shadow-md active:scale-[0.99]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">{desc}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-xs text-slate-400">{time}</span>
                        <span className="text-xs font-semibold text-brand-600">
                          {t("services.from")} {formatEGP(tier.priceFrom, locale)}
                        </span>
                      </div>
                    </div>
                    {tag && (
                      <Badge variant="success" className="shrink-0">
                        {tag}
                      </Badge>
                    )}
                  </div>
                </Card>
              </button>
            );
          })
        ) : (
          /* Other categories: show providers */
          <>
            {categoryProviders.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-slate-400">
                  {locale === "ar"
                    ? "لا يوجد مقدمو رعاية متاحون حالياً"
                    : "No providers available at the moment"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {categoryProviders.map((provider) => (
                  <ProviderCard
                    key={provider.id}
                    provider={provider}
                    locale={locale}
                    onClick={() => handleProviderClick(provider.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
