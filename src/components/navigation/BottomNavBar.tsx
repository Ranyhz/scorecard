"use client";

import {
  RectangleGrid2x2,
  BarChartBig,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/",
    label: "Collection",
    icon: RectangleGrid2x2,
  },
  {
    href: "/analysis",
    label: "Analysis",
    icon: BarChartBig,
  },
  {
    href: "/my-thesis",
    label: "My Thesis",
    icon: FileText,
  },
];

export default function BottomNavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-background dark:bg-background border-t border-border/80 dark:border-border/80 shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.5)]">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === "/" && pathname.startsWith("/collection"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-20 h-16 rounded-2xl transition-all duration-200",
                isActive
                  ? "shadow-neu-pressed dark:shadow-neu-dark-pressed text-primary"
                  : "shadow-neu dark:shadow-neu-dark text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
