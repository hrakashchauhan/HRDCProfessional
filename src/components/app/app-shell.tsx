"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessagesSquare,
  Briefcase,
  UserRound,
  CalendarDays,
  Compass,
  BookOpen,
  Award,
  Users,
  Mail,
  Settings,
  Menu,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { signInAs, signOut } from "@/lib/auth/actions";
import { roleMeta } from "@/lib/auth/roles";
import type { AppUser } from "@/lib/data/types";

type NavItem = { label: string; href: string; icon: LucideIcon; ready?: boolean };

function navFor(user: AppUser): NavItem[] {
  const base: NavItem[] = [
    { label: "Dashboard", href: "/app", icon: LayoutDashboard, ready: true },
    { label: "Community Feed", href: "/app/feed", icon: MessagesSquare, ready: true },
    { label: "Jobs", href: "/app/jobs", icon: Briefcase, ready: true },
    { label: "My Profile", href: `/app/profile/${user.handle}`, icon: UserRound, ready: true },
    { label: "Events", href: "/app/events", icon: CalendarDays },
    { label: "Mentorship", href: "/app/mentorship", icon: Compass },
    { label: "Resources", href: "/app/resources", icon: BookOpen },
    { label: "Spotlight", href: "/app/spotlight", icon: Award },
    { label: "Groups", href: "/app/groups", icon: Users },
    { label: "Messages", href: "/app/messages", icon: Mail },
    { label: "Settings", href: "/app/settings", icon: Settings },
  ];
  return base;
}

const demoRoles = [
  { id: "u_member", label: "HR Professional" },
  { id: "u_mentor", label: "Mentor / Leader" },
  { id: "u_company", label: "Company / Recruiter" },
  { id: "u_admin", label: "Admin / Moderator" },
];

function NavLinks({ user, onNavigate }: { user: AppUser; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1" aria-label="App">
      {navFor(user).map((item) => {
        const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
        const href = item.ready ? item.href : "/app/coming-soon";
        return (
          <Link
            key={item.label}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active ? "bg-ink text-ivory" : "text-muted-foreground hover:bg-ink/[0.05] hover:text-foreground",
            )}
          >
            <item.icon className={cn("size-[18px] shrink-0", active ? "text-ivory" : "text-muted-foreground group-hover:text-red")} />
            <span className="flex-1">{item.label}</span>
            {!item.ready && (
              <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">soon</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ user, children }: { user: AppUser; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const roleLabel = user.role === "guest" ? "Guest" : roleMeta[user.role].label;

  return (
    <div className="min-h-dvh bg-background">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <NavLinks user={user} />
        </div>
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-secondary-foreground">
            {user.role === "admin" ? <ShieldCheck className="size-4 text-red" /> : <UserRound className="size-4 text-red" />}
            <span className="text-xs font-semibold">{roleLabel}</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-lg sm:px-6">
          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <Logo />
              <div className="mt-2">
                <NavLinks user={user} onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search members, jobs, posts…"
              className="h-10 w-full rounded-full border border-input bg-card pl-9 pr-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
              <Bell className="size-5" />
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-red" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 transition-colors hover:bg-muted">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                  </Avatar>
                  <span className="hidden text-sm font-medium text-foreground sm:block">{user.name.split(" ")[0]}</span>
                  <ChevronDown className="size-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel>
                  <span className="block text-sm font-semibold text-foreground">{user.name}</span>
                  <span className="block font-normal text-muted-foreground">{roleLabel}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/app/profile/${user.handle}`}>
                    <UserRound /> My profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/app/coming-soon">
                    <Settings /> Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Switch demo role</DropdownMenuLabel>
                {demoRoles.map((r) => (
                  <form key={r.id} action={signInAs.bind(null, r.id)}>
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm outline-none transition-colors hover:bg-muted"
                    >
                      <span className={cn("size-2 rounded-full", user.id === r.id ? "bg-red" : "bg-border")} />
                      {r.label}
                    </button>
                  </form>
                ))}
                <DropdownMenuSeparator />
                <form action={signOut}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-red-deep outline-none transition-colors hover:bg-muted"
                  >
                    <LogOut className="size-4" /> Sign out
                  </button>
                </form>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
