"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Briefcase,
  FileText,
  User,
  Bell,
  Settings,
  TrendingUp,
  MessageSquare,
  Calendar,
  Bot
} from "lucide-react"

const menuItems = [
  {
    title: "Browse Jobs",
    href: "/candidate/dashboard",
    icon: Briefcase,
  },
  {
    title: "My Applications",
    href: "/candidate/applications",
    icon: FileText,
  },
  {
    title: "Resume Agent",
    href: "/candidate/resume-agent",
    icon: Bot,
  },
  {
    title: "Interviews Agent",
    href: "/candidate/interviews-agent",
    icon: Calendar,
  },
  {
    title: "Career Insights",
    href: "/candidate/insights",
    icon: TrendingUp,
  },
  {
    title: "Messages",
    href: "/candidate/messages",
    icon: MessageSquare,
  },
  {
    title: "Profile",
    href: "/candidate/profile",
    icon: User,
  },
  {
    title: "Notifications",
    href: "/candidate/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    href: "/candidate/settings",
    icon: Settings,
  },
]

export function CandidateSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:z-40 lg:border-r lg:border-gray-200 dark:lg:border-gray-800 lg:bg-white dark:lg:bg-gray-900 lg:pt-16">
      <div className="flex-1 flex flex-col min-h-0 overflow-y-auto">
        <nav className="flex-1 px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0",
                    isActive
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400"
                  )}
                />
                {item.title}
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

// Mobile sidebar component
export function CandidateMobileSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 lg:hidden transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full pt-16">
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0",
                      isActive
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400"
                    )}
                  />
                  {item.title}
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}
