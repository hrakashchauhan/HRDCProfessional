/** Brutalist page header used across all authenticated app sections. */
export function AppPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-5">
      <div>
        {eyebrow && (
          <span className="inline-block border-[3px] border-ink bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 text-3xl font-black tracking-[-0.025em] text-foreground sm:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm font-medium text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
