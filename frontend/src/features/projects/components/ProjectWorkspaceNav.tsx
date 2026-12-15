import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  Network,
  ShieldCheck,
  Calculator,
  FileText,
  Boxes,
  FileImage,
  BookOpen,
  ShieldAlert,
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
  const componentsPath = `${basePath}/architecture/components`
  const diagramsPath = `${basePath}/architecture/diagrams`
  const decisionsPath = `${basePath}/architecture/decisions`
  const findingsPath = `${basePath}/security/findings`

  return (
    <div className="border-b border-[#E6E9EF]">
      <nav className="flex gap-1 overflow-x-auto">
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

      <div className="flex items-center gap-2 px-4 pb-2">
        <NavLink
          to={componentsPath}
          className={({ isActive }) =>
            [
              'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-[#E5F4FF] text-[#0073EA]'
                : 'text-[#676879] hover:bg-[#F6F7FB] hover:text-[#323338]',
            ].join(' ')
          }
        >
          <Boxes size={14} />
          Components
        </NavLink>

        <NavLink
          to={diagramsPath}
          className={({ isActive }) =>
            [
              'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-[#E5F4FF] text-[#0073EA]'
                : 'text-[#676879] hover:bg-[#F6F7FB] hover:text-[#323338]',
            ].join(' ')
          }
        >
          <FileImage size={14} />
          Diagrams
        </NavLink>

        <NavLink
          to={decisionsPath}
          className={({ isActive }) =>
            [
              'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-[#E5F4FF] text-[#0073EA]'
                : 'text-[#676879] hover:bg-[#F6F7FB] hover:text-[#323338]',
            ].join(' ')
          }
        >
          <BookOpen size={14} />
          Decisions (ADRs)
        </NavLink>

        <NavLink
          to={findingsPath}
          className={({ isActive }) =>
            [
              'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-[#E5F4FF] text-[#0073EA]'
                : 'text-[#676879] hover:bg-[#F6F7FB] hover:text-[#323338]',
            ].join(' ')
          }
        >
          <ShieldAlert size={14} />
          Findings
        </NavLink>
      </div>
    </div>
  )
}
