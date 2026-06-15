"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShieldAlert,
  Users,
  Briefcase,
  FileText,
  Menu,
  ShieldCheck,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import type { AppUser } from "@/lib/data/types";

type NavItem = { label: string; href: string; icon: LucideIcon };

const NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Moderation", href: "/admin/moderation", icon: ShieldAlert },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Jobs & Companies", href: "/admin/jobs", icon: Briefcase },
  { label: "Content", href: "/admin/content", icon: FileText },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1.5" aria-label="Admin">
      {NAV.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 border-[2.5px] px-3 py-2 text-sm font-bold transition-all",
              active
                ? "border-ink bg-yellow text-ink shadow-[3px_3px_0_#e40303]"
                : "border-transparent text-paper/70 hover:border-yellow hover:bg-ink hover:text-yellow",
            )}
          >
            <item.icon className={cn("size-[18px] shrink-0", active ? "text-ink" : "text-paper/70 group-hover:text-yellow")} />
            <span className="flex-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ user, children }: { user: AppUser; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background">
      {/* Sidebar (desktop) — ink slab to distinguish the admin surface */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r-[3px] border-ink bg-ink lg:flex">
        <div className="flex h-16 items-center gap-2 border-b-[3px] border-yellow px-5">
          <ShieldCheck className="size-5 text-yellow" />
          <span className="font-mono text-[13px] font-black uppercase tracking-[0.16em] text-yellow">Admin</span>
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <NavLinks />
        </div>
        <div className="border-t-[3px] border-yellow p-3">
          <Link
            href="/app"
            className="flex items-center gap-2 border-[2.5px] border-yellow bg-paper px-3 py-2 text-ink transition-all hover:translate-x-[3px] hover:translate-y-[3px]"
          >
            <ArrowLeft className="size-4" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide">Back to app</span>
          </Link>
          <div className="mt-3 flex items-center gap-2 px-1">
            <span className="grid size-7 shrink-0 place-items-center border-2 border-yellow bg-yellow text-xs font-black text-ink">
              {user.initials}
            </span>
            <span className="truncate text-sm font-bold text-paper">{user.name}</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b-[3px] border-ink bg-paper px-4 sm:px-6">
          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open admin menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 border-r-[3px] border-ink bg-ink">
              <SheetTitle className="sr-only">Admin navigation</SheetTitle>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-yellow" />
                <span className="font-mono text-[13px] font-black uppercase tracking-[0.16em] text-yellow">Admin</span>
              </div>
              <div className="mt-5">
                <NavLinks onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <div className="flex items-center gap-2">
            <Logo />
            <span className="inline-block border-[3px] border-ink bg-red px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white">
              Admin
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/app">
                <ArrowLeft className="size-4" /> Back to app
              </Link>
            </Button>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
