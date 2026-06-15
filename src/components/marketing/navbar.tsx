"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { primaryNav } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b-3 border-ink transition-all duration-200",
        scrolled
          ? "bg-paper/95 backdrop-blur-sm"
          : "bg-paper",
        "border-b-[3px]",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <Logo />

        <div className="hidden items-center gap-0.5 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm px-3.5 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-yellow"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm" className="rounded-sm border-2 border-ink font-bold shadow-[3px_3px_0_#0a0a0a] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="sm" className="rounded-sm border-2 border-ink bg-red text-white font-bold shadow-[3px_3px_0_#0a0a0a] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all hover:bg-red">
            <Link href="/signup">Join Free ✦</Link>
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="hidden rounded-sm border-2 border-ink bg-red text-white font-bold shadow-[3px_3px_0_#0a0a0a] sm:inline-flex">
            <Link href="/signup">Join Free</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="rounded-sm border-2 border-ink shadow-[3px_3px_0_#0a0a0a]"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm border-l-[3px] border-ink bg-paper">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <div className="mt-4 flex flex-col gap-1">
                {primaryNav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-sm border-2 border-transparent px-3 py-3 text-base font-bold text-foreground transition-all hover:border-ink hover:bg-yellow hover:shadow-[3px_3px_0_#0a0a0a]"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <SheetClose asChild>
                  <Button asChild variant="outline" size="lg" className="rounded-sm border-2 border-ink font-bold shadow-[3px_3px_0_#0a0a0a]">
                    <Link href="/login">Login</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild size="lg" className="rounded-sm border-2 border-ink bg-red text-white font-bold shadow-[3px_3px_0_#0a0a0a] hover:bg-red">
                    <Link href="/signup">Join Free ✦</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
