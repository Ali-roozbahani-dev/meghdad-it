import { AdminSidebar } from "@/components/layout/panel/AdminSidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import React from "react"


export default function PanelLayout({ children }: {children: React.ReactNode}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <main className="w-350 mx-auto bg-white px-4 py-5">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}