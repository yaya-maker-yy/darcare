"use client";

import { useTranslation } from "@/lib/i18n/useTranslation";
import {
  adminMetrics,
  activeVisits,
  alerts,
  zoneUtilization,
} from "@/lib/mock/admin";
import StatCard from "@/components/ui/StatCard";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  Activity,
  Users,
  Clock,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info,
} from "lucide-react";

const statusBadgeVariant: Record<string, "warning" | "info" | "success"> = {
  en_route: "warning",
  in_progress: "info",
  completing: "success",
};

const statusLabel: Record<string, { en: string; ar: string }> = {
  en_route: { en: "En Route", ar: "\u0641\u064A \u0627\u0644\u0637\u0631\u064A\u0642" },
  in_progress: { en: "In Progress", ar: "\u062C\u0627\u0631\u064A\u0629" },
  completing: { en: "Completing", ar: "\u064A\u0643\u062A\u0645\u0644" },
};

const alertIcon: Record<string, React.ElementType> = {
  critical: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const alertBorderColor: Record<string, string> = {
  critical: "#EF4444",
  warning: "#F59E0B",
  info: "#3B82F6",
};

export default function AdminDashboardPage() {
  const { t, locale } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t("admin.title")}</h1>
        <p className="text-sm text-slate-500 mt-1">
          {locale === "ar"
            ? "\u0645\u0631\u0627\u0642\u0628\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0644\u0644\u0639\u0645\u0644\u064A\u0627\u062A"
            : "Real-time operations monitoring"}
        </p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          value={adminMetrics.activeVisits}
          label={t("admin.active_visits")}
          className="relative overflow-hidden"
        />
        <StatCard
          value={`${adminMetrics.providersOnline}/${adminMetrics.totalProviders}`}
          label={t("admin.providers_online")}
        />
        <StatCard
          value={`${adminMetrics.avgEta} min`}
          label={t("admin.avg_eta")}
        />
        <StatCard
          value={`${adminMetrics.slaCompliance}%`}
          label={t("admin.sla_compliance")}
        />
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Live Visits Table (wider) */}
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                {t("admin.live_visits")}
              </h2>
              <Badge variant="info" className="ms-auto">
                {activeVisits.length}
              </Badge>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0627\u0644\u062E\u062F\u0645\u0629" : "Service"}
                    </th>
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0645\u0642\u062F\u0645 \u0627\u0644\u0631\u0639\u0627\u064A\u0629" : "Provider"}
                    </th>
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0627\u0644\u0645\u0631\u064A\u0636" : "Patient"}
                    </th>
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" : "Zone"}
                    </th>
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0627\u0644\u062D\u0627\u0644\u0629" : "Status"}
                    </th>
                    <th className="px-4 py-2.5 text-start text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {locale === "ar" ? "\u0627\u0644\u0648\u0642\u062A" : "ETA/Time"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {activeVisits.map((visit) => (
                    <tr key={visit.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                        {visit.service}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {visit.providerName}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {visit.patientName}
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {visit.zone}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant={statusBadgeVariant[visit.status]}>
                          {locale === "ar"
                            ? statusLabel[visit.status].ar
                            : statusLabel[visit.status].en}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                        {visit.status === "en_route"
                          ? `${visit.eta} min`
                          : visit.startedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right - Alerts Panel */}
        <div>
          <Card className="p-0 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <h2 className="text-sm font-semibold text-slate-900">{t("admin.alerts")}</h2>
              <Badge variant="danger" className="ms-auto">
                {alerts.filter((a) => a.type === "critical").length}
              </Badge>
            </div>

            <div className="divide-y divide-slate-50">
              {alerts.map((alert) => {
                const Icon = alertIcon[alert.type];
                return (
                  <div
                    key={alert.id}
                    className="px-4 py-3"
                    style={{ borderInlineStart: `3px solid ${alertBorderColor[alert.type]}` }}
                  >
                    <div className="flex items-start gap-2.5">
                      <Icon
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          alert.type === "critical"
                            ? "text-red-500"
                            : alert.type === "warning"
                              ? "text-amber-500"
                              : "text-blue-500"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-slate-700">
                          {locale === "ar" ? alert.messageAr : alert.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Section: Zone Utilization */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Users className="h-4 w-4 text-brand-600" />
          <h2 className="text-sm font-semibold text-slate-900">
            {t("admin.provider_utilization")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {zoneUtilization.map((zone) => (
            <Card key={zone.zone}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {locale === "ar" ? zone.zoneAr : zone.zone}
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  {zone.utilization}%
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {zone.providers} {locale === "ar" ? "\u0645\u0642\u062F\u0645" : "providers"}
                </span>
                <span className="flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  {zone.activeVisits} {locale === "ar" ? "\u0646\u0634\u0637\u0629" : "active"}
                </span>
              </div>

              {/* Utilization Bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    zone.utilization >= 70
                      ? "bg-amber-500"
                      : zone.utilization >= 50
                        ? "bg-brand-500"
                        : "bg-emerald-500"
                  }`}
                  style={{ width: `${zone.utilization}%` }}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
