"use client";

import { cn } from "@/lib/utils/cn";
import {
  Home,
  Calendar,
  User,
  LayoutDashboard,
  DollarSign,
  Clock,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Home,
  Calendar,
  User,
  LayoutDashboard,
  DollarSign,
  Clock,
};

interface Tab {
  id: string;
  icon: string;
  label: string;
}

interface BottomNavProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function BottomNav({
  tabs,
  activeTab,
  onTabChange,
}: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 mx-auto max-w-[430px] border-t border-slate-100 bg-white">
      <div
        className="grid h-16 items-center"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}
      >
        {tabs.map((tab) => {
          const IconComponent = iconMap[tab.icon] ?? Home;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 py-1 transition-colors",
                isActive ? "text-brand-600" : "text-slate-400",
              )}
            >
              <IconComponent
                className={cn("h-5 w-5", isActive && "stroke-[2.5]")}
              />
              <span
                className={cn(
                  "text-[10px]",
                  isActive ? "font-semibold" : "font-medium",
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Safe area spacer for iPhone */}
      <div className="h-safe-area-inset-bottom" />
    </nav>
  );
}
