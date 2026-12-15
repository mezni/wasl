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

function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    (error as { response?: { status?: unknown } }).response?.status === 404
  )
}

type FetchState = { id: string; project?: Project; error?: string; notFound?: boolean }

function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { getProject, updateProject, deleteProject } = useProjects()
  const projectFromContext = projectId ? getProject(projectId) : undefined
  const [fetchState, setFetchState] = useState<FetchState | null>(null)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!notice || notice.type !== 'success') return
    const timer = window.setTimeout(() => setNotice(null), 3500)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    if (projectFromContext || !projectId) return

    let cancelled = false
    void projectsApi
      .getById(projectId)
      .then((data) => {
        if (!cancelled) setFetchState({ id: projectId, project: data })
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchState({
            id: projectId,
            error: getErrorMessage(err),
            notFound: isNotFoundError(err),
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [projectId, projectFromContext])

  const fetchedForCurrentId = fetchState?.id === projectId ? fetchState : null
  const project = projectFromContext ?? fetchedForCurrentId?.project
  const error = fetchedForCurrentId?.error ?? null
  const notFound = fetchedForCurrentId?.notFound ?? false
  // Loading when we have no context hit and either the list is still loading
  // or we don't have a fetch result for this id yet.
  const loading = !projectFromContext && !!projectId && !fetchedForCurrentId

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

  if (notFound) {
    return (
      <div className="mx-auto max-w-[1000px]">
        <PageHeader title="Project not found" />
        <Card>
          <EmptyState
            title="We couldn't find this project"
            description="The project may not exist, may have been removed, or the link may be incorrect."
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
    // No project in context and no fetch result for this id yet (e.g. fetch in flight
    // while the projects list already finished loading). Show a loading state.
    if (projectId) {
      return (
        <div className="mx-auto max-w-[1000px]">
          <PageHeader title="Project" description="Loading project..." />
          <Card>
            <p className="text-sm text-[#676879]">Loading project details...</p>
          </Card>
        </div>
      )
    }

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

        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => { setDeleteError(null); setIsDeleteOpen(true) }}>Delete</Button>
          <Button onClick={() => setIsEditOpen(true)}>Edit Project</Button>
        </div>
      </div>

      {notice && (
        <div
          className={`rounded-md border px-4 py-3 text-sm ${notice.type === 'success' ? 'border-[#bfe5c8] bg-[#edf9f0] text-[#1f7a43]' : 'border-[#f3c7cd] bg-[#fdebed] text-[#b63546]'}`}
          role={notice.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {notice.message}
        </div>
      )}

      <ProjectWorkspaceNav projectId={project.id} />

      {isProjectOverview ? <ProjectOverview project={project} /> : <Outlet />}

      <ProjectFormDrawer
        key={`${project.id}-${isEditOpen ? 'open' : 'closed'}`}
        isOpen={isEditOpen}
        project={project}
        onClose={() => setIsEditOpen(false)}
        onSubmit={async (data) => {
          await updateProject(project.id, data)
          setNotice({ type: 'success', message: 'Project updated successfully.' })
        }}
      />

      {isDeleteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isDeleting) {
              setIsDeleteOpen(false)
              setDeleteError(null)
            }
          }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="delete-project-title" className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl">
            <h2 id="delete-project-title" className="text-lg font-semibold text-[#323338]">Delete project</h2>
            <p className="mt-2 text-sm text-[#676879]">
              Are you sure you want to delete <span className="font-medium text-[#323338]">{project.name}</span>? This action cannot be undone.
            </p>
            {deleteError && (
              <div className="mt-4 rounded-md border border-[#f3c7cd] bg-[#fdebed] px-3 py-2 text-sm text-[#b63546]">
                {deleteError}
              </div>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" type="button" disabled={isDeleting} onClick={() => { setIsDeleteOpen(false); setDeleteError(null) }}>
                Cancel
              </Button>
              <Button
                type="button"
                disabled={isDeleting}
                className="bg-[#e2445c] hover:bg-[#c93b50] text-white"
                onClick={async () => {
                  setIsDeleting(true)
                  setDeleteError(null)
                  try {
                    await deleteProject(project.id)
                    navigate('/projects')
                  } catch (err) {
                    const message =
                      typeof err === 'object' && err !== null && 'response' in err &&
                      typeof (err as { response?: { data?: { detail?: unknown } } }).response?.data?.detail === 'string'
                        ? (err as { response: { data: { detail: string } } }).response.data.detail
                        : err instanceof Error && err.message
                          ? err.message
                          : 'Unable to delete project. Please try again.'
                    setDeleteError(message)
                  } finally {
                    setIsDeleting(false)
                  }
                }}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectDetailsPage
