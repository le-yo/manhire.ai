"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { 
  Home, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  HelpCircle,
  User
} from "lucide-react"

const navigation = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Job listings", href: "/dashboard/jobs", icon: FileText },
  { name: "Candidates", href: "/dashboard/candidates", icon: Users, badge: "New" },
  { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 bg-primary rounded flex items-center justify-center">
            <span className="text-white text-xs font-semibold">RA</span>
          </div>
          <span className="text-sm text-muted-foreground">ManHireAI</span>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="p-4 px-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-foreground truncate">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {user?.email}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 flex flex-col gap-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center px-3 py-2.5 text-sm font-medium rounded-lg
                transition-colors duration-200
                ${isActive 
                  ? 'bg-secondary text-secondary-foreground' 
                  : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                }
              `}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.name}
              {item.badge && (
                <span className="ml-auto bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Help Center */}
      <div className="p-4 px-6 border-t border-border">
        <Link
          href="/help"
          className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors duration-200"
        >
          <HelpCircle className="mr-3 h-5 w-5" />
          Help Center
        </Link>
      </div>
    </div>
  )
}
