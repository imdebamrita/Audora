"use client"

import * as React from "react"
import { useState } from "react"
import { Search } from "lucide-react"
import { SearchModal } from '@/components/layout/search-modal'
import {
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export default function SearchButton() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  return (
    <>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" asChild={false}>
          <div onClick={handleSearchClick} className="flex items-center gap-2 cursor-pointer">
            <div className="bg-background text-primary flex aspect-square size-8 items-center justify-center rounded-lg">
              <Search className="size-4" />
            </div>
            <div className="grid flex-1 text-left text-base leading-tight">
              <span className="truncate font-medium">Search Lectures</span>
            </div>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SearchModal
        open={isSearchModalOpen}
        onOpenChange={setIsSearchModalOpen}
      />
    </>
  )
}