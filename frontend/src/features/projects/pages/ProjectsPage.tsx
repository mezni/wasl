import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FolderKanban,
  Plus,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  MoreHorizontal,
} from 'lucide-react'

import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/common'

type ProjectStatus = 'In Progress' | 'Planning' | 'Completed' | 'On Hold'
type ProjectPriority = 'Critical' | 'High' | 'Medium' | 'Low'

interface Project {
  id: string
  name: string
  description: string
  owner: string
  status: ProjectStatus
  priority: ProjectPriority
  updated: string
}

const projects: Project[] = [
  {
    id: 'PRJ-001',
    name: 'Customer Portal',
    description: 'Digital customer self-service platform',
    owner: 'Mohamed Ali',
    status: 'In Progress',
    priority: 'High',
    updated: 'Dec 14, 2026',
  },
  {
    id: 'PRJ-002',
    name: 'AI Knowledge Assistant',
    description: 'Enterprise RAG-based knowledge platform',
    owner: 'Mohamed Ali',
    status: 'Planning',
    priority: 'Critical',
    updated: 'Dec 13, 2026',
  },
  {
    id: 'PRJ-003',
    name: 'Payment Modernization',
    description: 'Modernization of payment services',
    owner: 'Sarah Johnson',
    status: 'Completed',
    priority: 'High',
    updated: 'Dec 10, 2026',
  },
  {
    id: 'PRJ-004',
    name: 'Enterprise Data Platform',
    description: 'Centralized enterprise data platform',
    owner: 'David Chen',
    status: 'On Hold',
    priority: 'Medium',
    updated: 'Dec 8, 2026',
  },
  {
    id: 'PRJ-005',
    name: 'Supplier Integration',
    description: 'Integration platform for external suppliers',
    owner: 'Sarah Johnson',
    status: 'In Progress',
    priority: 'Low',
    updated: 'Dec 7, 2026',
  },
]

const statusTone: Record<
  ProjectStatus,
  'primary' | 'warning' | 'success' | 'neutral'
> = {
  'In Progress': 'primary',
  Planning: 'warning',
  Completed: 'success',
  'On Hold': 'neutral',
}

const priorityTone: Record<
  ProjectPriority,
  'danger' | 'warning' | 'primary' | 'neutral'
> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'primary',
  Low: 'neutral',
}

function ProjectsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesSearch =
        !normalizedSearch ||
        project.name.toLowerCase().includes(normalizedSearch) ||
        project.description.toLowerCase().includes(normalizedSearch) ||
        project.id.toLowerCase().includes(normalizedSearch)

      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter

      const matchesPriority =
        priorityFilter === 'All' || project.priority === priorityFilter

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [search, statusFilter, priorityFilter])

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Projects"
        description="Create, organize, and manage your solution architecture projects."
        actions={
          <Button leftIcon={<Plus size={16} />} disabled title="Available in Step 9">
            New Project
          </Button>
        }
      />

      {/* Summary */}
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'All Projects', value: projects.length },
          {
            label: 'In Progress',
            value: projects.filter((p) => p.status === 'In Progress').length,
          },
          {
            label: 'Planning',
            value: projects.filter((p) => p.status === 'Planning').length,
          },
          {
            label: 'Completed',
            value: projects.filter((p) => p.status === 'Completed').length,
          },
        ].map((item) => (
          <Card key={item.label} padding="md">
            <p className="text-xs text-[#676879]">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-[#323338]">
              {item.value}
            </p>
          </Card>
        ))}
      </div>

      {/* Project table */}
      <Card padding="none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e9ef] px-5 py-4">
          <div>
            <h2 className="font-semibold text-[#323338]">All Projects</h2>
            <p className="mt-1 text-xs text-[#9699a6]">
              {filteredProjects.length} of {projects.length} projects
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-9 min-w-52 items-center gap-2 rounded-md border border-[#d0d4e4] bg-white px-3">
              <Search size={15} className="text-[#9699a6]" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#9699a6]"
              />
            </div>

            <div className="flex h-9 items-center gap-2 rounded-md border border-[#d0d4e4] bg-white px-2">
              <SlidersHorizontal size={14} className="text-[#676879]" />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter by status"
                className="bg-transparent text-sm text-[#323338] outline-none"
              >
                <option value="All">All statuses</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              aria-label="Filter by priority"
              className="h-9 rounded-md border border-[#d0d4e4] bg-white px-2 text-sm text-[#323338] outline-none"
            >
              <option value="All">All priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-[#e6e9ef] bg-[#fafbfd] text-xs text-[#676879]">
                <th className="px-5 py-3 font-medium">
                  <span className="flex items-center gap-2">
                    Project <ArrowUpDown size={12} />
                  </span>
                </th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Last Updated</th>
                <th className="w-12 px-4 py-3" aria-label="Actions" />
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfd]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e5f2ff] text-[#0073ea]">
                        <FolderKanban size={17} />
                      </div>
                      <div>
                        <Link
                          to={`/projects/${project.id}`}
                          className="text-sm font-semibold text-[#323338] hover:text-[#0073ea]"
                        >
                          {project.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#9699a6]">
                          {project.id} · {project.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-sm text-[#676879]">
                    {project.owner}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      label={project.status}
                      tone={statusTone[project.status]}
                    />
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      label={project.priority}
                      tone={priorityTone[project.priority]}
                    />
                  </td>

                  <td className="px-4 py-4 text-xs text-[#676879]">
                    {project.updated}
                  </td>

                  <td className="px-4 py-4">
                    <button
                      type="button"
                      disabled
                      aria-label={`More actions for ${project.name}`}
                      title="Project actions will be added in a later step"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[#9699a6] hover:bg-[#f0f2f5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5">
                    <EmptyState
                      title="No projects found"
                      description="Try changing your search or filters to find a project."
                      icon={<FolderKanban size={22} />}
                      action={
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setSearch('')
                            setStatusFilter('All')
                            setPriorityFilter('All')
                          }}
                        >
                          Clear filters
                        </Button>
                      }
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default ProjectsPage
