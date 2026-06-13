import { cn } from "@/lib/utils";

/**
 * The HRDC signature motif — a four-point spark/asterisk used as a recurring
 * brand accent (hero, section eyebrows, dividers, empty states).
 */
export function Spark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-4", className)}
      {...props}
    >
      <path d="M12 0c.5 5.5 1.2 8.2 3.4 10.4C17.6 12.6 20.3 13.3 24 12c-5.5.5-8.2 1.2-10.4 3.4C11.4 17.6 10.7 20.3 12 24c-.5-5.5-1.2-8.2-3.4-10.4C6.4 11.4 3.7 10.7 0 12c5.5-.5 8.2-1.2 10.4-3.4C12.6 6.4 13.3 3.7 12 0Z" />
    </svg>
  );
}
