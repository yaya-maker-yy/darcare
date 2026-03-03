"use client";

import { useParams, useRouter } from "next/navigation";
import { Star, Shield, Clock, CheckCircle } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useBookingStore } from "@/lib/store/booking";
import { getProviderById } from "@/lib/mock/providers";
import Header from "@/components/layout/Header";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function ProviderProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useTranslation();
  const { setCategory, setProvider } = useBookingStore();

  const providerId = params.id as string;
  const provider = getProviderById(providerId);

  if (!provider) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-400">Provider not found</p>
      </div>
    );
  }

  const name = locale === "ar" ? provider.nameAr : provider.nameEn;
  const role = locale === "ar" ? provider.roleAr : provider.roleEn;
  const bio = locale === "ar" ? provider.bioAr : provider.bioEn;

  const handleBookNow = () => {
    setCategory(provider.category);
    setProvider(provider.id);
    router.push("/patient/booking");
  };

  return (
    <div className="flex flex-col pb-24">
      <Header
        title={name}
        showBack
        onBack={() => router.back()}
        locale={locale}
      />

      {/* Provider Hero */}
      <div className="flex flex-col items-center gap-3 px-4 py-6">
        <Avatar
          initials={provider.initials}
          color={provider.avatarColor}
          size="lg"
        />
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-900">{name}</h2>
          <p className="text-sm text-slate-500">{role}</p>
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
          <span className="text-lg font-bold text-slate-900">
            {provider.rating}
          </span>
          <span className="text-sm text-slate-400">
            ({provider.reviewCount})
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 px-4">
        <Card className="flex flex-col items-center gap-1 py-3">
          <CheckCircle className="h-5 w-5 text-emerald-500" />
          <p className="text-lg font-bold text-slate-900">
            {provider.completedVisits}
          </p>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "زيارة مكتملة" : "Visits"}
          </p>
        </Card>
        <Card className="flex flex-col items-center gap-1 py-3">
          <Shield className="h-5 w-5 text-brand-500" />
          <p className="text-lg font-bold text-slate-900">
            {provider.yearsExperience}
          </p>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "سنوات خبرة" : "Years Exp."}
          </p>
        </Card>
        <Card className="flex flex-col items-center gap-1 py-3">
          <Clock className="h-5 w-5 text-amber-500" />
          <p className="text-lg font-bold text-slate-900">
            {provider.etaMinutes}
          </p>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "دقيقة" : "min ETA"}
          </p>
        </Card>
      </div>

      {/* Credentials */}
      <div className="px-4 py-6">
        <h3 className="mb-3 text-sm font-bold text-slate-900">
          {locale === "ar" ? "الشهادات والتراخيص" : "Credentials & Licenses"}
        </h3>
        <div className="flex flex-col gap-2">
          {provider.credentials.map((cred, i) => (
            <div key={i} className="flex items-center gap-2">
              <Shield className="h-4 w-4 shrink-0 text-brand-500" />
              <span className="text-xs text-slate-600">{cred}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bio */}
      <div className="px-4 pb-6">
        <h3 className="mb-2 text-sm font-bold text-slate-900">
          {locale === "ar" ? "نبذة" : "About"}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">{bio}</p>
      </div>

      {/* Reviews */}
      {provider.reviews.length > 0 && (
        <div className="px-4 pb-6">
          <h3 className="mb-3 text-sm font-bold text-slate-900">
            {locale === "ar" ? "التقييمات" : "Reviews"} ({provider.reviews.length})
          </h3>
          <div className="flex flex-col gap-3">
            {provider.reviews.map((review) => (
              <Card key={review.id}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">
                    {review.patientName}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {locale === "ar" ? review.commentAr : review.comment}
                </p>
                <p className="mt-1.5 text-[10px] text-slate-400">
                  {review.date}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 start-0 end-0 z-30 mx-auto max-w-[430px] border-t border-slate-100 bg-white px-4 py-3">
        <Button size="lg" onClick={handleBookNow}>
          {t("common.book_now")}
        </Button>
      </div>
    </div>
  );
}
