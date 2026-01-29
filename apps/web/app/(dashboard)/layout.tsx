import { SidebarProvider, SidebarInset, SidebarTrigger } from "@foss-church/ui";
import { AppSidebar } from "@/components/app-sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-stone-200 bg-white/80 px-6 backdrop-blur-sm">
          <SidebarTrigger className="-ml-2" />
          <div className="flex-1" />
        </header>
        <main className="flex-1 bg-cream-100 bg-grid">
          <div className="container mx-auto p-6">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
