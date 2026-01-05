"use client"

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
  Sun,
  Moon,
  Monitor,
} from "lucide-react"
// import { useClerk, useUser } from "@clerk/nextjs"
import { useSession, signOut } from '@/lib/auth-client'
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { useRouter } from "next/navigation"
import { ApiKeyModal } from "./api-key-modal"
// Removed Button; using minimal icon buttons for theme switching

export function NavUser() {
  const { isMobile } = useSidebar()
  const { data: session } = useSession()
  const user = session?.user
  // const { signOut } = useClerk()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => setMounted(true), [])

  if (!user) {
    return null
  }

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/log-out');
    } catch (error) {
      console.error('Sign out failed:', error);
      // Still redirect to logout page even if sign out fails
      router.push('/log-out');
    }
  }

  const userDisplayName = user?.name || 'User'
  const userEmail = user?.email || 'No email'
  const userAvatar = user?.image || ''
  const userInitials = user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={userAvatar} alt={userDisplayName} />
                <AvatarFallback className="rounded-lg">{userInitials}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{userDisplayName}</span>
                <span className="truncate text-xs">{userEmail}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={userAvatar} alt={userDisplayName} />
                  <AvatarFallback className="rounded-lg">{userInitials}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{userDisplayName}</span>
                  <span className="truncate text-xs">{userEmail}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {mounted && (
              <>
                <div className="px-2 py-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Light theme"
                      onClick={() => setTheme("light")}
                      className={`h-8 w-8 rounded-md inline-flex items-center justify-center transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground ${theme === "light" ? "bg-accent text-accent-foreground" : ""
                        }`}
                    >
                      <Sun className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Dark theme"
                      onClick={() => setTheme("dark")}
                      className={`h-8 w-8 rounded-md inline-flex items-center justify-center transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground ${theme === "dark" ? "bg-accent text-accent-foreground" : ""
                        }`}
                    >
                      <Moon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="System theme"
                      onClick={() => setTheme("system")}
                      className={`h-8 w-8 rounded-md inline-flex items-center justify-center transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground ${theme === "system" ? "bg-accent text-accent-foreground" : ""
                        }`}
                    >
                      <Monitor className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Sparkles />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
