import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium " +
    "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 " +
    "disabled:opacity-50 disabled:pointer-events-none";

  const sizes: Record<Size, string> = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-base"
  };

  const variants: Record<Variant, string> = {
    primary:
      "bg-primary text-primary-content hover:bg-primary/90",
    secondary:
      "bg-base-200 text-base-content hover:bg-base-300",
    ghost:
      "bg-transparent hover:bg-base-200",
    outline:
      "border border-base-300/70 bg-base-100 hover:bg-base-200",
    danger:
      "bg-error text-error-content hover:bg-error/90"
  };

  return <button className={cn(base, sizes[size], variants[variant], className)} {...props} />;
}

