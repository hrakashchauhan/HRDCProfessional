import Link from "next/link";
import { Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatArticleDate } from "@/lib/format";
import type { Article } from "@/lib/data/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Card className="group relative gap-0 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Badge variant="default">{article.category}</Badge>
      <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold leading-snug text-foreground">
        <Link href={`/voice/${article.slug}`} className="after:absolute after:inset-0 transition-colors group-hover:text-brand">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
      <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
        <div className="grid size-9 place-items-center rounded-full bg-brand-50 text-xs font-semibold text-brand">
          {article.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-foreground">{article.author}</p>
          <p className="truncate text-xs text-muted-foreground">{article.authorRole}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3" /> {article.readMins}m
        </span>
      </div>
    </Card>
  );
}
