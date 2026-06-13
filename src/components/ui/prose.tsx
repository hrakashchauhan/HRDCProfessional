import { cn } from "@/lib/utils";

/** Editorial long-form text styling (articles, policies) without a plugin. */
export function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "max-w-none text-[1.0625rem] leading-relaxed text-foreground/85",
        "[&>p]:my-5",
        "[&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-foreground",
        "[&>h3]:mt-8 [&>h3]:mb-2 [&>h3]:font-display [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground",
        "[&>ul]:my-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:my-2 [&>ul>li]:marker:text-red",
        "[&>ol]:my-5 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol>li]:my-2 [&>ol>li]:marker:text-muted-foreground",
        "[&_a]:font-medium [&_a]:text-red-deep [&_a]:underline [&_a]:underline-offset-2",
        "[&>blockquote]:my-6 [&>blockquote]:border-l-4 [&>blockquote]:border-red [&>blockquote]:pl-5 [&>blockquote]:italic [&>blockquote]:text-foreground",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
