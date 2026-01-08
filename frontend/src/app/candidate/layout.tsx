"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { CandidateSidebar, CandidateMobileSidebar } from "@/components/layout/candidate-sidebar"
import { UserMenu } from "@/components/layout/user-menu"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Menu, X, Briefcase } from "lucide-react"
import Link from "next/link"

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  
  // Pages that should not have the dashboard layout (landing page, login, etc.)
  const isPublicPage = pathname === "/candidate" || pathname === "/candidate/login" || pathname === "/candidate/register"

  if (isPublicPage) {
    return <div className="min-h-screen overflow-y-auto">{children}</div>
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

            {/* Logo */}
            <Link href="/candidate/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white hidden sm:block">
                ManHire AI
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <ThemeSwitcher />
            <div className="pl-2 sm:pl-4 border-l border-gray-200 dark:border-gray-800">
              <UserMenu />
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <CandidateSidebar />
      <CandidateMobileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content with scroll and bottom padding for footer */}
      <main className="lg:pl-64 pt-16 pb-16 flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Sticky Footer - Always visible at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:pl-64">
        <Footer />
      </div>
    </div>
  )
}
