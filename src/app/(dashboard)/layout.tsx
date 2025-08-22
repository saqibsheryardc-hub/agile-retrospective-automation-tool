"use client";

import { Header } from "@/components/Header";
import { useAuth } from "@/components/hooks/useAuth";
import { Sidebar } from "@/components/sidebar";
import { SidebarProvider } from "@/contexts/SidebarContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        Loading...
      </div>
    );
  }
  if (!user) return null;
  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-auto p-[10px] md:p-[20px] lg:p-[20px] bg-[#F4F5F7]">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
