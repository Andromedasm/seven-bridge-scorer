import * as Toast from "@radix-ui/react-toast";
import { cn } from "../../lib/cn";

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <Toast.Provider swipeDirection="right">{children}<Toast.Viewport className="fixed bottom-4 right-4 z-50 w-[92vw] max-w-sm outline-none" /></Toast.Provider>;
}

export function SimpleToast({
  open,
  onOpenChange,
  title,
  description
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  description?: string;
}) {
  return (
    <Toast.Root
      open={open}
      onOpenChange={onOpenChange}
      className={cn("rounded-2xl border border-base-300/60 bg-base-100 shadow-lg p-4")}
    >
      <Toast.Title className="font-semibold">{title}</Toast.Title>
      {description ? <Toast.Description className="mt-1 text-sm opacity-70">{description}</Toast.Description> : null}
    </Toast.Root>
  );
}

