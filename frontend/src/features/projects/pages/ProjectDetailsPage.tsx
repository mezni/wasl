import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { Button, Card, EmptyState, PageHeader } from '../../../components/common'
import { useProjects } from '../context/useProjects'
import ProjectFormDrawer from '../components/ProjectFormDrawer'
import ProjectWorkspaceNav from '../components/ProjectWorkspaceNav'
import ProjectOverview from '../components/ProjectOverview'

function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { getProject, updateProject } = useProjects()
  const project = projectId ? getProject(projectId) : undefined
  const [isEditOpen, setIsEditOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const isProjectOverview =
    project != null && location.pathname === `/projects/${project.id}`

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

          <h1 className="text-2xl font-semibold text-[#323338]">
            {project.name}
          </h1>

          <p className="mt-1 text-sm text-[#676879]">
            {project.id} · {project.description}
          </p>
        </div>

        <Button onClick={() => setIsEditOpen(true)}>
          Edit Project
        </Button>
      </div>

      <ProjectWorkspaceNav projectId={project.id} />

      {isProjectOverview ? (
        <ProjectOverview project={project} />
      ) : (
        <Outlet />
      )}

      <ProjectFormDrawer
        key={`${project.id}-${isEditOpen ? 'open' : 'closed'}`}
        isOpen={isEditOpen}
        project={project}
        onClose={() => setIsEditOpen(false)}
        onSubmit={(data) => updateProject(project.id, data)}
      />
    </div>
  )
}

export default ProjectDetailsPage
