import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, Minus, ArrowRight, Briefcase, FileText, MessageSquare, Building2, CalendarDays } from "lucide-react";
import { AppPageHeader } from "@/components/app/app-page-header";
import { Button } from "@/components/ui/button";
import { getAdminMetrics, getSignupTrend, getPendingModeration } from "@/lib/data";
import type { ModerationKind } from "@/lib/data/types";

// Rotating collage fills keep the multi-color brutalist feel across metric tiles.
const TILE_FILL = ["bg-yellow", "bg-teal text-white", "bg-cobalt text-white", "bg-cream", "bg-red text-white", "bg-yellow"];

const KIND_ICON: Record<ModerationKind, typeof Briefcase> = {
  job: Briefcase,
  company: Building2,
  post: MessageSquare,
  comment: FileText,
  event: CalendarDays,
};

export default async function AdminDashboardPage() {
  const metrics = getAdminMetrics();
  const trend = getSignupTrend();
  const pending = getPendingModeration();
  const peak = Math.max(...trend.map((t) => t.value), 1);

  return (
    <div className="mx-auto max-w-6xl">
      <AppPageHeader
        eyebrow="Admin · Overview"
        title="Dashboard"
        description="Community health, growth funnel, and what needs your attention right now."
        action={
          <Button asChild variant="accent" size="sm">
            <Link href="/admin/moderation">
              Review queue <ArrowRight className="size-4" />
            </Link>
          </Button>
        }
      />

      {/* Metric cards */}
      <section aria-label="Key metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m, i) => {
          const TrendIcon = m.trend === "up" ? ArrowUpRight : m.trend === "down" ? ArrowDownRight : Minus;
          const trendColor = m.trend === "up" ? "text-teal" : m.trend === "down" ? "text-red" : "text-muted-foreground";
          return (
            <div
              key={m.label}
              className={`border-[3px] border-ink p-4 shadow-[5px_5px_0_#0a0a0a] ${TILE_FILL[i % TILE_FILL.length]}`}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">{m.label}</p>
              <p className="mt-2 text-3xl font-black tracking-[-0.025em]">{m.value}</p>
              <p className={`mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-bold ${trendColor}`}>
                <TrendIcon className="size-3.5" aria-hidden />
                {m.delta}
              </p>
            </div>
          );
        })}
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Sign-up trend bar chart */}
        <section
          aria-label="Weekly sign-up trend"
          className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] lg:col-span-3"
        >
          <div className="flex items-center justify-between border-b-[3px] border-ink pb-3">
            <h2 className="text-lg font-black uppercase tracking-[-0.01em]">Sign-up trend</h2>
            <span className="inline-block border-[3px] border-ink bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
              Last 8 weeks
            </span>
          </div>
          <div className="mt-5 flex h-56 items-end gap-2 sm:gap-3" role="img" aria-label="Bar chart of weekly sign-ups over the last 8 weeks">
            {trend.map((t, i) => (
              <div key={t.week} className="flex flex-1 flex-col items-center gap-2">
                <span className="font-mono text-[10px] font-bold text-muted-foreground">{t.value}</span>
                <div
                  className={`w-full border-[3px] border-ink ${i === trend.length - 1 ? "bg-red" : "bg-cobalt"}`}
                  style={{ height: `${(t.value / peak) * 100}%` }}
                />
                <span className="font-mono text-[10px] font-bold uppercase text-muted-foreground">{t.week}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Pending moderation snapshot */}
        <section
          aria-label="Pending moderation"
          className="border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] lg:col-span-2"
        >
          <div className="flex items-center justify-between border-b-[3px] border-ink pb-3">
            <h2 className="text-lg font-black uppercase tracking-[-0.01em]">Needs review</h2>
            <span className="grid size-7 place-items-center border-[3px] border-ink bg-red text-xs font-black text-white">
              {pending.length}
            </span>
          </div>
          <ul className="mt-4 flex flex-col gap-3">
            {pending.map((item) => {
              const Icon = KIND_ICON[item.kind];
              return (
                <li key={item.id} className="flex items-start gap-3 border-[2.5px] border-ink bg-paper p-3">
                  <span className="grid size-8 shrink-0 place-items-center border-2 border-ink bg-yellow text-ink">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-foreground">{item.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                      {item.kind} · {item.ago} ago
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <Button asChild variant="outline" size="sm" className="mt-4 w-full">
            <Link href="/admin/moderation">
              Open moderation queue <ArrowRight className="size-4" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
