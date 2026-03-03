"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Pill, FileText, Check } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useVisitStore } from "@/lib/store/visit";
import { getProviderById } from "@/lib/mock/providers";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatEGP } from "@/lib/utils/formatCurrency";

export default function VisitSummaryPage() {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const { rating, setRating, review, setReview } = useVisitStore();

  const [hoveredStar, setHoveredStar] = useState(0);

  const provider = getProviderById("prov-001")!;
  const providerName = locale === "ar" ? provider.nameAr : provider.nameEn;

  return (
    <div className="flex flex-col px-4 py-6 gap-5">
      {/* Success animation */}
      <div className="flex flex-col items-center gap-3 py-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
          >
            <Check className="h-10 w-10 text-emerald-600" strokeWidth={3} />
          </motion.div>
        </motion.div>
        <h1 className="text-xl font-bold text-slate-900">
          {t("visit_summary.visit_complete")}
        </h1>
      </div>

      {/* Visit details */}
      <Card>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t("visit_summary.summary")}
        </h3>
        <div className="flex flex-col gap-2.5">
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">
              {locale === "ar" ? "الخدمة" : "Service"}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {locale === "ar" ? "حقن عضلي" : "IM Injection"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">
              {locale === "ar" ? "مقدم الرعاية" : "Provider"}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {providerName}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">
              {locale === "ar" ? "التاريخ" : "Date"}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {locale === "ar" ? "٣ مارس ٢٠٢٦" : "March 3, 2026"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-slate-600">
              {locale === "ar" ? "المدة" : "Duration"}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {locale === "ar" ? "٣٠ دقيقة" : "30 min"}
            </span>
          </div>
          <div className="mt-1 border-t border-slate-100 pt-2.5 flex justify-between">
            <span className="text-sm font-semibold text-slate-700">
              {locale === "ar" ? "الإجمالي" : "Total"}
            </span>
            <span className="text-sm font-bold text-brand-600">
              {formatEGP(250, locale)}
            </span>
          </div>
        </div>
      </Card>

      {/* Provider notes */}
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <FileText className="h-4 w-4 text-brand-500" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t("visit_summary.provider_notes")}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          {locale === "ar"
            ? "تم إعطاء الحقنة العضلية بنجاح. لم تظهر أي آثار جانبية. يُنصح المريض بالراحة لمدة ١٥ دقيقة بعد الحقن وشرب الماء. في حالة حدوث أي تورم أو احمرار، يرجى التواصل فوراً."
            : "IM injection administered successfully. No adverse reactions observed. Patient is advised to rest for 15 minutes post-injection and stay hydrated. Contact us immediately if any swelling or redness occurs at the injection site."}
        </p>
      </Card>

      {/* Prescription */}
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <Pill className="h-4 w-4 text-emerald-500" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t("visit_summary.prescription")}
          </h3>
        </div>
        <div className="rounded-lg bg-emerald-50 p-3">
          <p className="text-sm font-semibold text-emerald-900">
            Paracetamol 500mg
          </p>
          <p className="text-xs text-emerald-700">
            {locale === "ar"
              ? "٣ مرات يومياً بعد الأكل — لمدة ٣ أيام"
              : "3 times daily after meals — for 3 days"}
          </p>
        </div>
      </Card>

      {/* Rating */}
      <Card>
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
          {t("visit_summary.rate_provider")}
        </h3>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredStar(star)}
              onMouseLeave={() => setHoveredStar(0)}
              className="transition-transform hover:scale-110 active:scale-95"
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
            >
              <Star
                className={`h-8 w-8 ${
                  star <= (hoveredStar || rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-200"
                }`}
              />
            </button>
          ))}
        </div>

        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder={t("visit_summary.write_review")}
          rows={3}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 resize-none"
        />
      </Card>

      {/* CTAs */}
      <div className="flex flex-col gap-3 pb-4">
        <Button size="lg" onClick={() => router.push("/patient/services/pharmacy")}>
          {t("visit_summary.order_meds")}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={() => router.push("/patient/booking")}
        >
          {t("visit_summary.book_followup")}
        </Button>
      </div>
    </div>
  );
}
