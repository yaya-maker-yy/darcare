"use client";

import { usePathname, useRouter } from "next/navigation";
import MobileShell from "@/components/layout/MobileShell";
import BottomNav from "@/components/layout/BottomNav";
import { useTranslation } from "@/lib/i18n/useTranslation";

const hideBottomNavPaths = [
  "/patient/onboarding",
  "/patient/booking",
  "/patient/matching",
  "/patient/tracking",
  "/patient/visit-summary",
];

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t, locale } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();

  const shouldHideNav = hideBottomNavPaths.some((p) => pathname.startsWith(p));

  const tabs = [
    { id: "home", icon: "Home", label: t("nav.home") },
    { id: "bookings", icon: "Calendar", label: t("nav.bookings") },
    { id: "profile", icon: "User", label: t("nav.profile") },
  ];

  const activeTab = pathname.includes("/bookings")
    ? "bookings"
    : pathname.includes("/profile")
      ? "profile"
      : "home";

  const handleTabChange = (tabId: string) => {
    switch (tabId) {
      case "home":
        router.push("/patient");
        break;
      case "bookings":
        router.push("/patient/bookings");
        break;
      case "profile":
        router.push("/patient/profile");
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
