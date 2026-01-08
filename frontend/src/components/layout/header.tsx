"use client"

import { Search, Settings, Filter } from "lucide-react"

interface HeaderProps {
  title: string
  showCreateButton?: boolean
  onCreateClick?: () => void
  onSearchChange?: (query: string) => void
  searchPlaceholder?: string
}

export function Header({ title, showCreateButton = false, onCreateClick, onSearchChange, searchPlaceholder = "Search" }: HeaderProps) {
  return (
    <header style={{ 
      display: 'flex', 
      height: '64px', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      borderBottom: '1px solid #e5e7eb', 
      backgroundColor: 'white', 
      padding: '0 24px' 
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: '600', color: '#111827' }}>{title}</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 12px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#6b7280',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#111827'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
          >
            <Filter size={16} />
            Display
          </button>
          <button 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 12px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#6b7280',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#111827'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}
          >
            <Settings size={16} />
            Settings
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search 
            size={16} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: '#9ca3af' 
            }} 
          />
          <input
            placeholder={searchPlaceholder}
            onChange={(e) => onSearchChange?.(e.target.value)}
            style={{
              width: '320px',
              paddingLeft: '40px',
              paddingRight: '16px',
              paddingTop: '8px',
              paddingBottom: '8px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#9ca3af'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#d1d5db'}
          />
        </div>

        {/* Create Button */}
        {showCreateButton && (
          <button 
            onClick={onCreateClick}
            style={{
              backgroundColor: 'black',
              color: 'white',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#374151'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'black'}
          >
            Create Listing
          </button>
        )}
      </div>
    </header>
  )
}
