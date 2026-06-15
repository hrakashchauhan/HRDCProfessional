import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 rounded-sm border-[3px] border-ink",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper shadow-[4px_4px_0_#0a0a0a] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none",
        accent:  "bg-red text-white shadow-[4px_4px_0_#0a0a0a] hover:bg-red hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none",
        secondary: "bg-yellow text-ink shadow-[4px_4px_0_#0a0a0a] hover:bg-yellow hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none",
        outline: "border-[3px] border-ink bg-paper text-ink shadow-[4px_4px_0_#0a0a0a] hover:bg-yellow hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none",
        ghost: "border-transparent shadow-none text-foreground hover:bg-yellow hover:border-ink",
        link: "border-transparent shadow-none text-red underline-offset-4 hover:underline",
        destructive: "bg-destructive text-destructive-foreground shadow-[4px_4px_0_#0a0a0a] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none",
      },
      size: {
        sm:      "h-9  px-4  text-sm",
        default: "h-11 px-5  text-sm",
        lg:      "h-12 px-6  text-base",
        xl:      "h-14 px-8  text-base",
        icon:    "size-11",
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
