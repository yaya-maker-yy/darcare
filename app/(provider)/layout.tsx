"use client";

import { usePathname, useRouter } from "next/navigation";
import MobileShell from "@/components/layout/MobileShell";
import BottomNav from "@/components/layout/BottomNav";
import { useTranslation } from "@/lib/i18n/useTranslation";

const hideBottomNavPaths = [
  "/provider/job",
  "/provider/visit",
];

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t, locale } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();

  const shouldHideNav = hideBottomNavPaths.some((p) => pathname.startsWith(p));

  const tabs = [
    { id: "dashboard", icon: "LayoutDashboard", label: t("nav.dashboard") },
    { id: "schedule", icon: "Clock", label: t("nav.schedule") },
    { id: "earnings", icon: "DollarSign", label: t("nav.earnings") },
    { id: "profile", icon: "User", label: t("nav.profile") },
  ];

  const activeTab = pathname.includes("/schedule")
    ? "schedule"
    : pathname.includes("/earnings")
      ? "earnings"
      : pathname.includes("/profile")
        ? "profile"
        : "dashboard";

  const handleTabChange = (tabId: string) => {
    switch (tabId) {
      case "dashboard":
        router.push("/provider");
        break;
      case "schedule":
        router.push("/provider/schedule");
        break;
      case "earnings":
        router.push("/provider/earnings");
        break;
      case "profile":
        router.push("/provider/profile");
        break;
    }
  };

  return (
    <MobileShell>
      <div dir={locale === "ar" ? "rtl" : "ltr"} className={locale === "ar" ? "font-arabic" : ""}>
        <div className={shouldHideNav ? "" : "pb-20"}>
          {children}
        </div>
        {!shouldHideNav && (
          <BottomNav
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
        )}
      </div>
    </MobileShell>
  );
}
