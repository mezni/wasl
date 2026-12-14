import type { ReactNode } from 'react'
import TopNavigation from './TopNavigation'

interface AppShellProps {
  children: ReactNode
}

function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <TopNavigation />

      <div className="flex min-h-screen pt-12">
        {/* Sidebar */}
        <aside className="fixed bottom-0 left-0 top-12 w-60 border-r border-[#d0d4e4] bg-white">
          <div className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9699a6]">
              Workspace
            </p>

            <p className="mt-3 text-sm text-[#676879]">
              Navigation will be added in the next step.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="ml-60 min-h-[calc(100vh-48px)] flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell
