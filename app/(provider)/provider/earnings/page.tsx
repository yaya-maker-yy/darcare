"use client";

import { useTranslation } from "@/lib/i18n/useTranslation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import StatCard from "@/components/ui/StatCard";
import BarChart from "@/components/ui/BarChart";
import { DollarSign } from "lucide-react";

const recentPayouts = [
  { date: "Feb 28, 2026", dateAr: "\u0662\u0668 \u0641\u0628\u0631\u0627\u064A\u0631 \u0662\u0660\u0662\u0666", amount: "EGP 3,850", amountAr: "\u0663,\u0668\u0665\u0660 \u062C.\u0645" },
  { date: "Feb 21, 2026", dateAr: "\u0662\u0661 \u0641\u0628\u0631\u0627\u064A\u0631 \u0662\u0660\u0662\u0666", amount: "EGP 4,100", amountAr: "\u0664,\u0661\u0660\u0660 \u062C.\u0645" },
  { date: "Feb 14, 2026", dateAr: "\u0661\u0664 \u0641\u0628\u0631\u0627\u064A\u0631 \u0662\u0660\u0662\u0666", amount: "EGP 3,500", amountAr: "\u0663,\u0665\u0660\u0660 \u062C.\u0645" },
];

export default function EarningsPage() {
  const { t, locale } = useTranslation();

  const dailyData = [60, 85, 45, 95, 70, 80, 50];
  const dailyLabels = locale === "ar"
    ? ["\u0627\u062B\u0646", "\u062B\u0644\u0627", "\u0623\u0631\u0628", "\u062E\u0645\u064A", "\u062C\u0645\u0639", "\u0633\u0628\u062A", "\u0623\u062D\u062F"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="flex flex-col">
      {/* Indigo Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 px-5 pt-6 pb-8 text-white text-center">
        <p className="text-indigo-200 text-sm mb-1">{t("earnings.this_week")}</p>
        <h1 className="text-4xl font-bold">
          {locale === "ar" ? "\u0664,\u0662\u0662\u0665 \u062C.\u0645" : "EGP 4,225"}
        </h1>
        <p className="text-indigo-300 text-sm mt-1">
          {locale === "ar" ? "\u2248 \u0668\u0664.\u0665\u0660$ \u062F\u0648\u0644\u0627\u0631" : "\u2248 $84.50 USD"}
        </p>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* 2x2 Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard value="12" label={t("earnings.completed_visits")} />
          <StatCard
            value={locale === "ar" ? "\u0663\u0665\u0662 \u062C.\u0645" : "EGP 352"}
            label={t("earnings.avg_per_visit")}
          />
          <StatCard
            value={locale === "ar" ? "\u0663\u0664\u0633 \u0662\u0660\u062F" : "34h 20m"}
            label={t("earnings.online_hours")}
          />
          <StatCard value="94%" label={t("earnings.acceptance_rate")} />
        </div>

        {/* Daily Breakdown */}
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-4">
            {t("earnings.daily_breakdown")}
          </h2>
          <BarChart
            data={dailyData}
            labels={dailyLabels}
            color="#6366F1"
          />
        </Card>

        {/* Recent Payouts */}
        <div>
          <h2 className="text-sm font-semibold text-slate-700 mb-3">
            {t("earnings.recent_payouts")}
          </h2>
          <div className="space-y-2">
            {recentPayouts.map((payout, idx) => (
              <Card key={idx} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <DollarSign className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {locale === "ar" ? payout.amountAr : payout.amount}
                    </p>
                    <p className="text-xs text-slate-400">
                      {locale === "ar" ? payout.dateAr : payout.date}
                    </p>
                  </div>
                </div>
                <Badge variant="success">{t("earnings.paid")}</Badge>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
