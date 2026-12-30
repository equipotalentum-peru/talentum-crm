import { Suspense } from "react";
import AdminSidebar from "@/components/admin/admin-sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      <Suspense
        fallback={
          <aside
            aria-hidden="true"
            className="fixed inset-y-0 left-0 z-40 hidden h-screen w-[262px] bg-[#10294b] md:block"
          />
        }
      >
        <AdminSidebar />
      </Suspense>

      <main className="min-h-screen pl-[262px] max-md:pl-0">
        {children}
      </main>
    </div>
  );
}