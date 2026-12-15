import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FolderKanban,
  Plus,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  MoreHorizontal,
  AlertCircle,
} from 'lucide-react'

import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/common'
import { useProjects } from '../context/useProjects'
import ProjectFormDrawer from '../components/ProjectFormDrawer'
import type { ProjectPriority, ProjectStatus } from '../types/project'

const statusTone: Record<ProjectStatus, 'primary' | 'warning' | 'success' | 'neutral'> = {
  'In Progress': 'primary',
  Planning: 'warning',
  Completed: 'success',
  'On Hold': 'neutral',
}

const priorityTone: Record<ProjectPriority, 'danger' | 'warning' | 'primary' | 'neutral'> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'primary',
  Low: 'neutral',
}

function ProjectsPage() {
  const { projects, loading, error, refreshProjects, addProject } = useProjects()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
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
        project.code.toLowerCase().includes(normalizedSearch)
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter
      const matchesPriority = priorityFilter === 'All' || project.priority === priorityFilter
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [projects, search, statusFilter, priorityFilter])

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Projects"
        description="Create, organize, and manage your solution architecture projects."
        actions={
          <Button leftIcon={<Plus size={16} />} onClick={() => setIsCreateOpen(true)}>
            New Project
          </Button>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: 'All Projects', value: projects.length },
          { label: 'In Progress', value: projects.filter((p) => p.status === 'In Progress').length },
          { label: 'Planning', value: projects.filter((p) => p.status === 'Planning').length },
          { label: 'Completed', value: projects.filter((p) => p.status === 'Completed').length },
        ].map((item) => (
          <Card key={item.label} padding="md">
            <p className="text-xs text-[#676879]">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-[#323338]">{loading ? '—' : item.value}</p>
          </Card>
        ))}
      </div>

      <Card padding="none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e9ef] px-5 py-4">
          <div>
            <h2 className="font-semibold text-[#323338]">All Projects</h2>
            <p className="mt-1 text-xs text-[#9699a6]">
              {loading ? 'Loading projects...' : `${filteredProjects.length} of ${projects.length} projects`}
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
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status" className="bg-transparent text-sm text-[#323338] outline-none">
                <option value="All">All statuses</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)} aria-label="Filter by priority" className="h-9 rounded-md border border-[#d0d4e4] bg-white px-2 text-sm text-[#323338] outline-none">
              <option value="All">All priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        {error ? (
          <div className="px-5 py-10">
            <div className="mx-auto max-w-lg rounded-lg border border-[#f3c7cd] bg-[#fff7f8] p-6 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#fdebed] text-[#e2445c]">
                <AlertCircle size={20} />
              </div>
              <h3 className="text-sm font-semibold text-[#323338]">Could not load projects</h3>
              <p className="mt-2 text-sm text-[#676879]">{error}</p>
              <p className="mt-2 text-xs text-[#9699a6]">No mock data is shown. PostgreSQL via the API is the source of truth.</p>
              <div className="mt-4 flex justify-center">
                <Button variant="secondary" size="sm" onClick={() => void refreshProjects()}>Retry</Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-[#e6e9ef] bg-[#fafbfd] text-xs text-[#676879]">
                  <th className="px-5 py-3 font-medium">
                    <span className="flex items-center gap-2">Project <ArrowUpDown size={12} /></span>
                  </th>
                  <th className="px-4 py-3 font-medium">Owner</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Priority</th>
                  <th className="px-4 py-3 font-medium">Last Updated</th>
                  <th className="w-12 px-4 py-3" aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#676879]">
                      Loading projects from the server...
                    </td>
                  </tr>
                )}

                {!loading && filteredProjects.map((project) => (
                  <tr key={project.id} className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfd]">
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e5f2ff] text-[#0073ea]">
                          <FolderKanban size={17} />
                        </div>
                        <div>
                          <Link to={`/projects/${project.id}`} className="text-sm font-semibold text-[#323338] hover:text-[#0073ea]">
                            {project.name}
                          </Link>
                          <p className="mt-1 text-xs text-[#9699a6]">{project.code} · {project.description || 'No description'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-[#676879]">{project.owner}</td>
                    <td className="px-4 py-4"><StatusBadge label={project.status} tone={statusTone[project.status]} /></td>
                    <td className="px-4 py-4"><StatusBadge label={project.priority} tone={priorityTone[project.priority]} /></td>
                    <td className="px-4 py-4 text-xs text-[#676879]">{project.updatedAt || '—'}</td>
                    <td className="px-4 py-4">
                      <button type="button" disabled aria-label={`More actions for ${project.name}`} title="Project actions will be added in a later step" className="flex h-8 w-8 items-center justify-center rounded-md text-[#9699a6] hover:bg-[#f0f2f5] disabled:cursor-not-allowed disabled:opacity-40">
                        <MoreHorizontal size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {!loading && filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5">
                      <EmptyState
                        title="No projects found"
                        description="No projects were returned by the API for the current filters."
                        icon={<FolderKanban size={22} />}
                        action={
                          <Button variant="secondary" size="sm" onClick={() => { setSearch(''); setStatusFilter('All'); setPriorityFilter('All') }}>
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
        )}
      </Card>

      <ProjectFormDrawer
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={async (data) => {
          await addProject(data)
        }}
      />
    </div>
  )
}

export default ProjectsPage
