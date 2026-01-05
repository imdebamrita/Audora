import * as React from "react"
import {
  Command,
  Edit,
} from "lucide-react"

import { NavUser } from "@/components/layout/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import LectureList from "@/components/lecture/lecture-list"
import Link from "next/link"
import SearchButton from "@/components/layout/search-button"
import { ApiKeyModal } from "./api-key-modal"

const navItems = [
  {
    title: "Create Lecture",
    url: "/",
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <ApiKeyModal />
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="">
                <div className="bg-background text-primary flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-base leading-tight">
                  <span className="truncate font-medium">Audora</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>

          {/* Navigation Items */}
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton size="lg" asChild>
                <Link href={item.url}>
                  <div className="bg-background text-primary flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Edit className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-base leading-tight">
                    <span className="truncate font-medium">{item.title}</span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}

          {/* Search Button - Client Component */}
          <SearchButton />

        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <LectureList />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
