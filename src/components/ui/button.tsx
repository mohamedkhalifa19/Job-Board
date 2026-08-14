import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variants and sizing lifted directly from design.md > Components > Buttons.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-sm whitespace-nowrap rounded font-body text-body-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-[#2c1eb0] active:bg-[#241893]",
        secondary:
          "border border-secondary bg-transparent text-secondary hover:bg-secondary/5 active:bg-secondary/10",
        ghost: "bg-transparent text-primary hover:bg-primary/5 active:bg-primary/10",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        lg: "h-12 px-lg text-body-md",
        md: "h-10 px-md",
        sm: "h-8 px-md text-label-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
