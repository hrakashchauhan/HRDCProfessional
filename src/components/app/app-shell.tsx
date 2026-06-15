"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { getUnreadNotificationCount, getTotalUnreadMessages } from "@/lib/data";
import type { AppUser } from "@/lib/data/types";

type NavItem = { label: string; href: string; icon: LucideIcon };

function navFor(user: AppUser): NavItem[] {
  return [
    { label: "Dashboard", href: "/app", icon: LayoutDashboard },
    { label: "Community Feed", href: "/app/feed", icon: MessagesSquare },
    { label: "Jobs", href: "/app/jobs", icon: Briefcase },
    { label: "My Profile", href: `/app/profile/${user.handle}`, icon: UserRound },
    { label: "Events", href: "/app/events", icon: CalendarDays },
    { label: "Mentorship", href: "/app/mentorship", icon: Compass },
    { label: "Resources", href: "/app/resources", icon: BookOpen },
    { label: "Spotlight", href: "/app/spotlight", icon: Award },
    { label: "Groups", href: "/app/groups", icon: Users },
    { label: "Messages", href: "/app/messages", icon: Mail },
    { label: "Settings", href: "/app/settings", icon: Settings },
  ];
}

const demoRoles = [
  { id: "u_member", label: "HR Professional" },
  { id: "u_mentor", label: "Mentor / Leader" },
  { id: "u_company", label: "Company / Recruiter" },
  { id: "u_admin", label: "Admin / Moderator" },
];

function NavLinks({ user, onNavigate }: { user: AppUser; onNavigate?: () => void }) {
  const pathname = usePathname();
  const unreadMsgs = getTotalUnreadMessages();
  return (
    <nav className="flex flex-col gap-1.5" aria-label="App">
      {navFor(user).map((item) => {
        const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
        const isMessages = item.label === "Messages";
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 border-[2.5px] px-3 py-2 text-sm font-bold transition-all",
              active
                ? "border-ink bg-yellow text-ink shadow-[3px_3px_0_#0a0a0a]"
                : "border-transparent text-muted-foreground hover:border-ink hover:bg-paper hover:text-foreground hover:shadow-[3px_3px_0_#0a0a0a]",
            )}
          >
            <item.icon className={cn("size-[18px] shrink-0", active ? "text-ink" : "text-muted-foreground group-hover:text-red")} />
            <span className="flex-1">{item.label}</span>
            {isMessages && unreadMsgs > 0 && (
              <span className="grid size-5 place-items-center border-2 border-ink bg-red text-[10px] font-black text-white">{unreadMsgs}</span>
            )}
          </Link>
        );
      })}
      {user.role === "admin" && (
        <Link
          href="/admin"
          onClick={onNavigate}
          className="group mt-2 flex items-center gap-3 border-[2.5px] border-ink bg-ink px-3 py-2 text-sm font-bold text-yellow shadow-[3px_3px_0_#e40303] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
        >
          <ShieldCheck className="size-[18px] shrink-0" />
          <span className="flex-1">Admin Console</span>
        </Link>
      )}
    </nav>
  );
}

export function AppShell({ user, children }: { user: AppUser; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const roleLabel = user.role === "guest" ? "Guest" : roleMeta[user.role].label;
  const unread = getUnreadNotificationCount();

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/app/search?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };

  return (
    <div className="min-h-dvh bg-background">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r-[3px] border-ink bg-cream lg:flex">
        <div className="flex h-16 items-center border-b-[3px] border-ink px-5">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <NavLinks user={user} />
        </div>
        <div className="border-t-[3px] border-ink p-3">
          <div className="flex items-center gap-2 border-[3px] border-ink bg-ink px-3 py-2 text-yellow">
            {user.role === "admin" ? <ShieldCheck className="size-4" /> : <UserRound className="size-4" />}
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide">{roleLabel}</span>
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
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 border-r-[3px] border-ink bg-cream">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <Logo />
              <div className="mt-4">
                <NavLinks user={user} onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <form onSubmit={onSearch} className="relative hidden max-w-md flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search members, jobs, events, posts…"
              aria-label="Search"
              className="h-10 w-full border-[2.5px] border-ink bg-card pl-9 pr-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </form>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/app/notifications"
              aria-label={`Notifications${unread ? ` (${unread} unread)` : ""}`}
              className="relative grid size-10 place-items-center border-[2.5px] border-ink bg-card transition-all hover:bg-yellow"
            >
              <Bell className="size-5" />
              {unread > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center border-2 border-ink bg-red text-[10px] font-black text-white">
                  {unread}
                </span>
              )}
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 border-[2.5px] border-ink bg-card py-1 pl-1 pr-2.5 transition-colors hover:bg-yellow">
                  <span className="grid size-8 place-items-center border-2 border-ink bg-yellow text-xs font-black text-ink">
                    {user.initials}
                  </span>
                  <span className="hidden text-sm font-bold text-foreground sm:block">{user.name.split(" ")[0]}</span>
                  <ChevronDown className="size-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]">
                <DropdownMenuLabel>
                  <span className="block text-sm font-black text-foreground">{user.name}</span>
                  <span className="block font-mono text-[11px] font-medium text-muted-foreground">{roleLabel}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/app/profile/${user.handle}`}>
                    <UserRound /> My profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/app/settings">
                    <Settings /> Settings
                  </Link>
                </DropdownMenuItem>
                {user.role === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin">
                      <ShieldCheck /> Admin console
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Switch demo role</DropdownMenuLabel>
                {demoRoles.map((r) => (
                  <form key={r.id} action={signInAs.bind(null, r.id)}>
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-sm font-medium outline-none transition-colors hover:bg-yellow"
                    >
                      <span className={cn("size-2.5 border-2 border-ink", user.id === r.id ? "bg-red" : "bg-transparent")} />
                      {r.label}
                    </button>
                  </form>
                ))}
                <DropdownMenuSeparator />
                <form action={signOut}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-sm font-bold text-red outline-none transition-colors hover:bg-red hover:text-white"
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
