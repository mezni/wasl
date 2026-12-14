import { useState } from 'react'
import type { ReactNode } from 'react'
import TopNavigation from './TopNavigation'
import WorkspaceSidebar from './WorkspaceSidebar'

interface AppShellProps {
  children: ReactNode
}

function AppShell({ children }: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <TopNavigation />

      <WorkspaceSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main
        className={`min-h-screen pt-12 transition-all duration-200 ${
          sidebarCollapsed ? 'ml-[72px]' : 'ml-60'
        }`}
      >
        <div className="p-8">{children}</div>
      </main>
    </div>
  )
}

export default AppShell
