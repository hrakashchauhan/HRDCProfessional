import Link from "next/link";
import { Clock } from "lucide-react";
import type { Article } from "@/lib/data/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="group relative flex flex-col border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none">
      <span className="inline-block border-2 border-ink bg-cobalt px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white">
        {article.category}
      </span>
      <h3 className="mt-3 line-clamp-2 text-lg font-black leading-snug text-foreground">
        <Link href={`/voice/${article.slug}`} className="after:absolute after:inset-0 transition-colors group-hover:text-red">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>
      <div className="mt-5 flex items-center gap-3 border-t-[2px] border-ink/15 pt-4">
        <div className="grid size-9 place-items-center border-2 border-ink bg-yellow text-xs font-black text-ink">
          {article.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-foreground">{article.author}</p>
          <p className="truncate font-mono text-[10px] text-muted-foreground">{article.authorRole}</p>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-muted-foreground">
          <Clock className="size-3" /> {article.readMins}m
        </span>
      </div>
    </div>
  );
}
