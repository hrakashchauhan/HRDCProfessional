import type { LucideIcon } from "lucide-react";

/** Brutalist empty state for app sections with no data yet. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center border-[3px] border-dashed border-ink bg-paper px-6 py-14 text-center">
      <span className="grid size-14 place-items-center border-[3px] border-ink bg-yellow text-ink shadow-[4px_4px_0_#0a0a0a]">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-foreground">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm font-medium text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
