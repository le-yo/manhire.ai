import { ThemeSwitcher } from "@/components/theme-switcher"
import { UserMenu } from "@/components/layout/user-menu"

interface PageHeaderProps {
  title: string
  description?: string
  showSearch?: boolean
  onSearchChange?: (query: string) => void
  searchPlaceholder?: string
  children?: React.ReactNode
}

export function PageHeader({ 
  title, 
  description, 
  showSearch = false, 
  onSearchChange, 
  searchPlaceholder = "Search...",
  children 
}: PageHeaderProps) {
  return (
    <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="flex flex-col space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {showSearch && (
              <div className="relative">
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  className="w-80 px-3 py-2 text-sm border border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
                />
              </div>
            )}
            {children && (
              <div className="flex items-center space-x-2">
                {children}
              </div>
            )}
            <UserMenu />
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </div>
  )
}
