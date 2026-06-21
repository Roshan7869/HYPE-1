import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold text-sm uppercase tracking-button transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-cream-2 shadow-sm hover:shadow-gold hover:-translate-y-[1px]",
        light:
          "bg-cream-2 text-ink shadow-sm ring-1 ring-line/60 hover:ring-line hover:shadow-md hover:-translate-y-[1px]",
        dark:
          "bg-ink text-cream-2 shadow-sm hover:shadow-md hover:-translate-y-[1px]",
        outline:
          "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.02] hover:-translate-y-[1px]",
        ghost:
          "border border-line-light text-white/70 hover:border-line-light-strong hover:text-white hover:bg-line-light-soft hover:-translate-y-[1px]",
        link: "text-ink underline-offset-4 hover:underline normal-case tracking-normal",
        gold:
          "bg-gold text-white shadow-sm hover:shadow-gold hover:bg-gold-light hover:-translate-y-[1px]",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        icon: "h-11 w-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
