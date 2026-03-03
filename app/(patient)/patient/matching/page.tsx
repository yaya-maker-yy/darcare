"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { getProviderById } from "@/lib/mock/providers";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";

export default function MatchingPage() {
  const [isMatched, setIsMatched] = useState(false);
  const router = useRouter();
  const { t, locale } = useTranslation();

  const matchedProvider = getProviderById("prov-001")!;
  const providerName =
    locale === "ar" ? matchedProvider.nameAr : matchedProvider.nameEn;
  const providerRole =
    locale === "ar" ? matchedProvider.roleAr : matchedProvider.roleEn;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMatched(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-44px)] flex-col items-center justify-center px-6">
      <AnimatePresence mode="wait">
        {!isMatched ? (
          /* Searching Animation */
          <motion.div
            key="searching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Pulsing circles */}
            <div className="relative flex h-48 w-48 items-center justify-center">
              <motion.div
                className="absolute h-48 w-48 rounded-full bg-brand-200"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute h-36 w-36 rounded-full bg-brand-300"
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.2, 0.4] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              />
              <motion.div
                className="absolute h-24 w-24 rounded-full bg-brand-400"
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.3, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
              />
              {/* Center dot */}
              <div className="relative h-6 w-6 rounded-full bg-brand-600" />
            </div>

            <div className="text-center">
              <p className="text-base font-bold text-slate-900">
                {t("matching.finding")}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {t("matching.searching")}
              </p>
            </div>
          </motion.div>
        ) : (
          /* Matched Card */
          <motion.div
            key="matched"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="flex w-full flex-col items-center gap-6"
          >
            {/* Success badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100"
            >
              <svg
                className="h-8 w-8 text-emerald-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12l5 5L20 7" />
              </svg>
            </motion.div>

            <p className="text-lg font-bold text-slate-900">
              {t("matching.found")}
            </p>

            {/* Provider Card */}
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center gap-3">
                <Avatar
                  initials={matchedProvider.initials}
                  color={matchedProvider.avatarColor}
                  size="lg"
                />
                <div className="text-center">
                  <h3 className="text-base font-bold text-slate-900">
                    {providerName}
                  </h3>
                  <p className="text-sm text-slate-500">{providerRole}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-slate-900">
                    {matchedProvider.rating}
                  </span>
                  <span className="text-xs text-slate-400">
                    ({t("matching.reviews", {
                      count: matchedProvider.reviewCount,
                    })})
                  </span>
                </div>
                <p className="text-sm font-medium text-brand-600">
                  {t("matching.eta_away", {
                    minutes: matchedProvider.etaMinutes,
                  })}
                </p>
              </div>
            </div>

            <Button
              size="lg"
              onClick={() => router.push("/patient/tracking")}
            >
              {t("matching.track")}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
