import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        // Editorial: ink = neutral primary, accent = brand red, secondary = cream
        default: "bg-ink text-ivory shadow-soft hover:bg-ink/90",
        accent: "bg-primary text-primary-foreground shadow-soft hover:bg-red-deep",
        secondary: "bg-secondary text-secondary-foreground border border-cream-deep hover:brightness-[0.98]",
        outline: "border border-ink/20 bg-transparent text-foreground hover:bg-ink/[0.04] hover:border-ink/35",
        ghost: "text-foreground hover:bg-ink/[0.05]",
        link: "text-red-deep underline-offset-4 hover:underline rounded-md",
        destructive: "bg-destructive text-destructive-foreground shadow-soft hover:brightness-95",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-base font-semibold",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
