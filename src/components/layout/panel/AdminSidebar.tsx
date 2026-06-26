"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { MdOutlineAddCircleOutline } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5"
import { LuUsersRound } from "react-icons/lu"
import { AiOutlineProduct, AiOutlineDashboard } from "react-icons/ai"
import { BsDiagram3 } from "react-icons/bs";


import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import LogOutBtn from "./LogOutBtn"
import { useAuth } from "@/hooks/get/useAuth";

const items = [
  { title: "داشبورد", href: "/panel/admin", icon: AiOutlineDashboard },
  { title: "محصولات", href: "/panel/admin/products", icon: AiOutlineProduct },
  { title: "اضافه کردن محصول", href: "/panel/admin/add-products", icon: MdOutlineAddCircleOutline },
  { title: "دسته بندی ها", href: "/panel/admin/categories", icon: BsDiagram3 },
  { title: "کاربران", href: "/panel/admin/users", icon: LuUsersRound },
  { title: "تنظیمات", href: "/panel/admin/settings", icon: IoSettingsOutline },
]

export function AdminSidebar() {
  const {data : user , isPending , error} = useAuth();

  const pathname = usePathname()  
  
  
  return (
    <Sidebar 
    collapsible="icon" 
    className="[--sidebar-width:15rem] [--sidebar-width-icon:4rem]">
      <SidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="font-bold text-[20px]">Admin Panel</div>
        {!!user && <div className="text-muted-foreground">{user.userName}</div>}        
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={"font-bold text-[20px]"}>منو</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = pathname === item.href
                const Icon = item.icon

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        "gap-2 py-8 rounded-none",
                        "group-data-[collapsible=icon]:my-3",
                        active && "bg-[#d6d6d6]"
                      )}
                    >
                      <Link href={item.href}>
                        <Icon className="size-6!" />
                        <span className="text-[16px] font-bold">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <LogOutBtn />        
      </SidebarFooter>
    </Sidebar>
  )
}
