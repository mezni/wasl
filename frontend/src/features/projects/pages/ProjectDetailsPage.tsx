import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft } from 'lucide-react'

import { Button, Card, EmptyState, PageHeader } from '../../../components/common'
import { useProjects } from '../context/useProjects'
import ProjectFormDrawer from '../components/ProjectFormDrawer'
import ProjectWorkspaceNav from '../components/ProjectWorkspaceNav'
import ProjectOverview from '../components/ProjectOverview'
import { projectsApi } from '../api/projectsApi'
import type { Project } from '../types/project'

function getErrorMessage(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as { response?: { data?: { detail?: unknown } } }).response?.data?.detail === 'string'
  ) {
    return (error as { response: { data: { detail: string } } }).response.data.detail
  }
  if (error instanceof Error && error.message) return error.message
  return 'Unable to load this project. Please try again.'
}

function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { getProject, updateProject } = useProjects()
  const projectFromContext = projectId ? getProject(projectId) : undefined
  const [project, setProject] = useState<Project | undefined>(projectFromContext)
  const [loading, setLoading] = useState(!projectFromContext)
  const [error, setError] = useState<string | null>(null)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (projectFromContext) {
      setProject(projectFromContext)
      setLoading(false)
      setError(null)
      return
    }

    if (!projectId) return

    let cancelled = false
    setLoading(true)
    setError(null)
    projectsApi
      .getById(projectId)
      .then((data) => {
        if (!cancelled) setProject(data)
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [projectId, projectFromContext])

  if (loading) {
    return (
      <div className="mx-auto max-w-[1000px]">
        <PageHeader title="Project" description="Loading project..." />
        <Card>
          <p className="text-sm text-[#676879]">Loading project details...</p>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-[1000px]">
        <PageHeader title="Project" />
        <Card>
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#fdebed] text-[#e2445c]">
              <AlertCircle size={20} />
            </div>
            <h3 className="text-sm font-semibold text-[#323338]">Could not load project</h3>
            <p className="mt-2 text-sm text-[#676879]">{error}</p>
            <div className="mt-4 flex justify-center gap-2">
              <Link to="/projects">
                <Button variant="secondary" leftIcon={<ArrowLeft size={15} />}>
                  Back to Projects
                </Button>
              </Link>
              <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-[1000px]">
        <PageHeader title="Project not found" />
        <Card>
          <EmptyState
            title="We couldn't find this project"
            description="The project may not exist or may have been removed."
            action={
              <Link to="/projects">
                <Button variant="secondary" leftIcon={<ArrowLeft size={15} />}>
                  Back to Projects
                </Button>
              </Link>
            }
          />
        </Card>
      </div>
    )
  }

  const isProjectOverview = location.pathname === `/projects/${project.id}`

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <button
            type="button"
            onClick={() => navigate('/projects')}
            className="mb-3 text-sm text-[#676879] hover:text-[#0073EA]"
          >
            ← Back to projects
          </button>

          <h1 className="text-2xl font-semibold text-[#323338]">{project.name}</h1>
          <p className="mt-1 text-sm text-[#676879]">
            {project.code} · {project.description || 'No description'}
          </p>
        </div>

        <Button onClick={() => setIsEditOpen(true)}>Edit Project</Button>
      </div>

      <ProjectWorkspaceNav projectId={project.id} />

      {isProjectOverview ? <ProjectOverview project={project} /> : <Outlet />}

      <ProjectFormDrawer
        key={`${project.id}-${isEditOpen ? 'open' : 'closed'}`}
        isOpen={isEditOpen}
        project={project}
        onClose={() => setIsEditOpen(false)}
        onSubmit={async (data) => {
          await updateProject(project.id, data)
        }}
      />
    </div>
  )
}

export default ProjectDetailsPage
