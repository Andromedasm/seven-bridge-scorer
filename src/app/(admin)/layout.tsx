// src/app/(admin)/layout.tsx
import { AdminSidebar } from '@/components/shared/AdminSidebar';
import { Toaster } from '@/components/ui/sonner';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-8">{children}</main>
      <Toaster richColors />
    </div>
  );
}

