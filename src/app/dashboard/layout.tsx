"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, Package, Users, Workflow, BarChart3, GitBranch,
  Layers, Code2, Search, Settings, Sparkles, LogOut, ChevronLeft,
  ChevronRight, Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/items", icon: Package, label: "Items" },
  { href: "/dashboard/users", icon: Users, label: "Users" },
  { href: "/dashboard/scenarios", icon: Workflow, label: "Scenarios" },
  { href: "/dashboard/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/dashboard/ab-tests", icon: GitBranch, label: "A/B Tests" },
  { href: "/dashboard/segments", icon: Layers, label: "Segments" },
  { href: "/dashboard/reql", icon: Code2, label: "ReQL Editor" },
  { href: "/dashboard/search", icon: Search, label: "Search" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-teal-400 animate-pulse" />
          <span className="text-neutral-400">Loading...</span>
        </div>
      </div>
    );
  }

  // Allow access without auth for demo purposes
  const userName = session?.user?.name || "Demo User";
  const userEmail = session?.user?.email || "demo@recommenday.ai";
  const userImage = session?.user?.image || "";

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-screen bg-[#0A0A0C] border-r border-white/5 flex flex-col z-30 transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-white/5">
          <Sparkles className="w-6 h-6 text-teal-400 shrink-0" />
          {!collapsed && <span className="ml-3 font-medium tracking-tight text-sm">Recommenday.ai</span>}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Tooltip key={item.href} delayDuration={0}>
                <TooltipTrigger>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                      isActive
                        ? "bg-teal-500/10 text-teal-400"
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </TooltipTrigger>
                {collapsed && (
                  <TooltipContent side="right" className="bg-[#16181D] border-white/10">
                    {item.label}
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="px-2 py-2 border-t border-white/5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="w-full justify-center text-neutral-500 hover:text-white"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>

        {/* User */}
        <div className="p-3 border-t border-white/5">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button className={cn(
                "flex items-center gap-3 w-full p-2 rounded-lg hover:bg-white/5 transition-colors",
                collapsed && "justify-center"
              )}>
                <Avatar className="w-7 h-7">
                  <AvatarImage src={session.user?.image || ""} />
                  <AvatarFallback className="bg-teal-500/20 text-teal-400 text-xs">
                    {session.user?.name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex-1 text-left">
                    <div className="text-xs font-medium truncate">{session.user?.name}</div>
                    <div className="text-[10px] text-neutral-500 truncate">{session.user?.email}</div>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-[#16181D] border-white/10">
              <DropdownMenuItem className="text-neutral-400">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })} className="text-red-400">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        collapsed ? "ml-16" : "ml-64"
      )}>
        {/* Top Bar */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#050505]/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-medium text-neutral-300">
              {navItems.find((item) => item.href === pathname)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-teal-500/30 text-teal-400 text-xs">Pro Plan</Badge>
            <Button variant="ghost" size="icon" className="text-neutral-400 hover:text-white">
              <Bell className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
