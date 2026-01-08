"use client"

import { ReactNode } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { UserMenu } from "@/components/layout/user-menu"
import { Bell, Search, Plus } from "lucide-react"

interface DashboardHeaderProps {
  title: string
  subtitle?: string
  children?: ReactNode
  showNotifications?: boolean
  showSearch?: boolean
  primaryAction?: {
    label: string
    href?: string
    onClick?: () => void
    icon?: ReactNode
  }
  secondaryActions?: Array<{
    label: string
    href?: string
    onClick?: () => void
    variant?: "default" | "outline" | "ghost"
  }>
}

export function DashboardHeader({
  title,
  subtitle,
  children,
  showNotifications = true,
  showSearch = false,
  primaryAction,
  secondaryActions = []
}: DashboardHeaderProps) {
  const { user } = useAuth()

  return (
    <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-6">
        {/* Left side - Title and subtitle */}
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-xl font-semibold text-foreground">{title}</h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
            {children}
          </div>
        </div>

        {/* Right side - Actions and notifications */}
        <div className="flex items-center gap-3">
          {/* Search */}
          {showSearch && (
            <Button variant="outline" size="sm">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          )}

          {/* Secondary Actions */}
          {secondaryActions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || "outline"}
              size="sm"
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          ))}

          {/* Primary Action */}
          {primaryAction && (
            <Button size="sm" onClick={primaryAction.onClick}>
              {primaryAction.icon && primaryAction.icon}
              {primaryAction.label}
            </Button>
          )}

          {/* Notifications */}
          {showNotifications && (
            <div className="relative">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  3
                </Badge>
              </Button>
            </div>
          )}

          {/* User Menu with Dropdown */}
          <div className="ml-3 pl-3 border-l border-border">
            <UserMenu />
          </div>
        </div>
      </div>
    </div>
  )
}

// Preset header configurations for common pages
export const DashboardHeaders = {
  home: (user: any) => ({
    title: `Welcome back, ${user?.firstName || 'User'}!`,
    subtitle: "Here's what's happening with your recruitment today.",
    primaryAction: {
      label: "New Job",
      icon: <Plus className="h-4 w-4 mr-2" />,
      href: "/dashboard/jobs"
    }
  }),
  
  jobs: () => ({
    title: "Job Listings",
    subtitle: "Manage your job postings and track applications",
    showSearch: true,
    primaryAction: {
      label: "Create Job",
      icon: <Plus className="h-4 w-4 mr-2" />
    },
    secondaryActions: [
      { label: "Export", variant: "outline" as const },
      { label: "Filter", variant: "outline" as const }
    ]
  }),
  
  candidates: () => ({
    title: "Candidates",
    subtitle: "Review and manage candidate applications",
    showSearch: true,
    secondaryActions: [
      { label: "Export", variant: "outline" as const },
      { label: "Filter", variant: "outline" as const }
    ]
  }),
  
  reports: () => ({
    title: "Reports & Analytics",
    subtitle: "Track your recruitment performance and insights",
    primaryAction: {
      label: "Export Report"
    },
    secondaryActions: [
      { label: "Date Range", variant: "outline" as const }
    ]
  }),
  
  settings: () => ({
    title: "Settings",
    subtitle: "Manage your account settings and preferences",
    showNotifications: false
  })
}
