import { cn } from "../../lib/cn";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-xl border border-base-300/70 bg-base-100 px-3 text-sm",
        "focus:outline-none focus:ring-2 focus:ring-primary/35",
        "placeholder:opacity-60",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-xl border border-base-300/70 bg-base-100 px-3 text-sm",
        "focus:outline-none focus:ring-2 focus:ring-primary/35",
        className
      )}
      {...props}
    />
  );
}

