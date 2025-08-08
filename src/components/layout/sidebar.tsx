"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Calculator,
  ShieldCheck,
  HelpCircle,
  SquarePercent,
  Landmark,
  Tag,
  House,
} from "lucide-react";
import Image from "next/image";

import Cookies from "js-cookie";
import { useAuthStore } from "@/src/lib/store/authStore";
import { LogoutButton } from "../logoutButton";

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const registrationType =
    user?.registration_type ||
    Cookies.get("registration_type") ||
    Cookies.get("registrationType");
  const isIndividual = registrationType === "individual";

  // Menu items for organization users
  const organizationMenuItems = [
    {
      title: "Home",
      href: "/admin",
      icon: <House className="h-5 w-5" />,
    },
    {
      title: "Dashboard",
      href: "/admin/dashboard",
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      title: "Accounting",
      href: "/admin/accounting",
      icon: <Calculator className="h-5 w-5" />,
    },
    {
      title: "Invoice",
      href: "/admin/invoice",
      icon: <FileText className="h-5 w-5" />,
    },
    {
      title: "Compliances",
      href: "/admin/compliances",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
    {
      title: "Taxes",
      href: "/admin/taxes",
      icon: <SquarePercent className="h-5 w-5" />,
    },
    {
      title: "Banking",
      href: "/admin/banking",
      icon: <Landmark className="h-5 w-5" />,
    },
    {
      title: "Subscription Plan",
      href: "/admin/subscription",
      icon: <Tag className="h-5 w-5" />,
    },
  ];

  // Menu items for individual users
  const individualMenuItems = [
    {
      title: "Home",
      href: "/admin",
      icon: <House className="h-5 w-5" />,
    },
  ];

  // Select menu items based on user type
  const menuItems = isIndividual ? individualMenuItems : organizationMenuItems;

  return (
    <div className="fixed left-0 top-0 bottom-0 w-64 bg-background border-r border-border h-full overflow-y-auto">
      {/* Sidebar Header */}
      <div className="flex items-center px-6 py-6 ">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Icon" width={18} height={20} />
          <span className="text-xl font-semibold">Fiing</span>
        </Link>
      </div>

      {/* Menu Items */}
      <div className="px-3 py-4">
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive ? "text-primary bg-primary/10" : "text-gray-500 hover:bg-muted"
                }`}
              >
                {item.icon}
                <span className="text-sm font-semibold tracking-wide">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section with Help and Logout */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
        <Link
          href="/help"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-600 hover:bg-muted transition-colors"
        >
          <HelpCircle className="h-5 w-5" />
          <span className="text-sm font-semibold">Help</span>
        </Link>

        <div className="mt-2">
          <LogoutButton
            variant="ghost"
            size="default"
            className="w-full justify-start text-gray-600 px-3 py-2 rounded-md hover:bg-muted transition-colors flex items-center gap-3 text-sm font-semibold"
          />
        </div>
      </div>
    </div>
  );
}
