"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Search,
  Users,
  Building2,
  List,
  Sparkles,
  UserCircle2,
  Target,
  FileText,
  MessageSquare,
  Send,
  Calendar,
  ChevronLeft,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  label: string;
  section: string;
  path: string;
  badge?: string; 
}

const Sidebar = ({ isCollapsed, onToggle }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems: MenuItem[] = [
    { icon: Home, label: "Home", section: "main", path: "/home" },
  ];

  const prospectItems = [
    { icon: Search, label: "Search", section: "prospects", path: "/search" },
    { icon: Users, label: "Contacts", section: "prospects", path: "/contacts" },
    { icon: Building2, label: "Companies", section: "prospects", path: "/companies" },
    { icon: List, label: "Lists", section: "prospects", path: "/lists" },
    { icon: Sparkles, label: "Enrichment", section: "prospects", badge: "beta", path: "/enrichment" },
    { icon: UserCircle2, label: "Visitors", section: "prospects", path: "/visitors" },
    { icon: Target, label: "Intent", section: "prospects", path: "/intent" },
    { icon: FileText, label: "Forms", section: "prospects", path: "/forms" },
  ];

  const engageItems = [
    { icon: MessageSquare, label: "WebChat", section: "engage", path: "/webchat" },
    { icon: Send, label: "Campaigns", section: "engage", path: "/campaigns" },
    { icon: Calendar, label: "Sequencer", section: "engage", badge: "beta", path: "/" },
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const isActive = (path: string) => pathname === path;

  const renderMenuItems = (items: typeof menuItems) =>
    items.map((item) => (
      <button
        key={item.label}
        onClick={() => handleNavigation(item.path)}
        className={cn(
          "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          isCollapsed && "justify-center px-2",
          isActive(item.path)
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        )}
      >
        <item.icon className="h-4 w-4 flex-shrink-0" />
        {!isCollapsed && <span>{item.label}</span>}
        {!isCollapsed && item?.badge && (
          <Badge
            variant="secondary"
            className="bg-primary text-primary-foreground text-xs px-1.5"
          >
            {item?.badge}
          </Badge>
        )}
      </button>
    ));

  return (
    <div
      className={cn(
        "flex h-screen flex-col border-r border-border bg-background transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-[#5c7ea4] to-[#aa64a2] bg-clip-text text-transparent">
    graph8
  </span>
            <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs px-2">
              alpha
            </Badge>
          </div>
        )}
        <button
          onClick={onToggle}
          className={cn(
            "flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors",
            isCollapsed && "mx-auto"
          )}
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform",
              isCollapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      <div
        className="flex-1 overflow-y-auto py-4 scrollbar-hide"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div className="space-y-1 px-3">{renderMenuItems(menuItems)}</div>

        <div className="mt-6 px-3">
          {!isCollapsed && (
            <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Prospects
            </h3>
          )}
          <div className="space-y-1">{renderMenuItems(prospectItems)}</div>
        </div>

        <div className="mt-6 px-3">
          {!isCollapsed && (
            <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Engage
            </h3>
          )}
          <div className="space-y-1">{renderMenuItems(engageItems)}</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
