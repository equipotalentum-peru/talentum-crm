import AdminSidebar from "@/components/admin/admin-sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen">
      <AdminSidebar />

      <main className="min-h-screen pl-[262px] max-md:pl-0">
        {children}
      </main>
    </div>
  );
}