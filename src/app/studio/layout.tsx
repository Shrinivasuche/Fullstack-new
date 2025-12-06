import type { ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { HomeNavbar } from "@/modules/home/ui/components/home-navbar";
import { StudioSidebar } from "@/modules/studio/ui/components/studio-sidebar";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="w-full min-h-screen">
        <HomeNavbar />
        <div className="flex min-h-screen pt-16">
          <StudioSidebar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
