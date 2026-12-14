import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  Network,
  ShieldCheck,
  Calculator,
  FileText,
} from 'lucide-react'

interface ProjectWorkspaceNavProps {
  projectId: string
}

const sections = [
  {
    label: 'Overview',
    path: '',
    icon: LayoutDashboard,
  },
  {
    label: 'Requirements',
    path: '/requirements',
    icon: ClipboardList,
  },
  {
    label: 'Architecture',
    path: '/architecture',
    icon: Network,
  },
  {
    label: 'Security',
    path: '/security',
    icon: ShieldCheck,
  },
  {
    label: 'Cost Estimation',
    path: '/costing',
    icon: Calculator,
  },
  {
    label: 'Documents',
    path: '/documents',
    icon: FileText,
  },
]

export default function ProjectWorkspaceNav({
  projectId,
}: ProjectWorkspaceNavProps) {
  const basePath = `/projects/${projectId}`

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-[#E6E9EF]">
      {sections.map((section) => {
        const Icon = section.icon
        const destination = `${basePath}${section.path}`

        return (
          <NavLink
            key={section.label}
            to={destination}
            end={section.path === ''}
            className={({ isActive }) =>
              [
                'flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'border-[#0073EA] text-[#0073EA]'
                  : 'border-transparent text-[#676879] hover:bg-[#F6F7FB] hover:text-[#323338]',
              ].join(' ')
            }
          >
            <Icon size={16} />
            {section.label}
          </NavLink>
        )
      })}
    </nav>
  )
}
