import { type ComponentPropsWithRef, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "default" | "secondary" | "outline" | "ghost" | "light" | "destructive" | "link";
type Size = "default" | "small" | "sm" | "lg" | "icon";

const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-primary-strong",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  link: "text-primary underline-offset-4 hover:underline",
  primary: "bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-primary-strong",
  secondary: "bg-highlight text-highlight-foreground shadow-soft hover:-translate-y-0.5 hover:bg-highlight-strong",
  outline: "border border-primary/20 bg-background/80 text-primary hover:-translate-y-0.5 hover:bg-secondary",
  ghost: "text-foreground hover:bg-secondary",
  light: "bg-background text-primary shadow-soft hover:-translate-y-0.5 hover:bg-secondary",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-14 px-8 py-4 text-sm",
  default: "min-h-12 px-5 py-3 text-sm",
  small: "min-h-10 px-4 py-2 text-sm",
  icon: "size-11 p-0",
};

export function buttonClass(variant: Variant = "primary", size: Size = "default") {
  return cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size]);
}

export type ButtonProps = ComponentPropsWithRef<"button"> & { variant?: Variant | undefined; size?: Size | undefined };

export function buttonVariants({ variant = "primary", size = "default" }: { variant?: Variant | undefined; size?: Size | undefined } = {}) {
  return buttonClass(variant, size);
}

export function Button({ className, variant = "primary", size = "default", ...props }: ButtonProps) {
  return <button className={cn(buttonClass(variant, size), className)} {...props} />;
}

export function ButtonLink({ className, variant = "primary", size = "default", ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }) {
  return <a className={cn(buttonClass(variant, size), className)} {...props} />;
}
