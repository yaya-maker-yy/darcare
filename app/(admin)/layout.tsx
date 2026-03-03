"use client";

import AdminSidebar from "@/components/layout/AdminSidebar";
import { useTranslation } from "@/lib/i18n/useTranslation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = useTranslation();

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`flex min-h-screen bg-slate-50 ${locale === "ar" ? "font-arabic" : ""}`}
    >
      <AdminSidebar />
      <main className="flex-1 lg:ps-0">
        <div className="p-4 md:p-6 lg:p-8 pt-16 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
