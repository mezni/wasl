import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  FileText,
  FolderKanban,
  Network,
  Pencil,
  ShieldCheck,
  Users,
  ClipboardList,
  Activity,
  BriefcaseBusiness,
} from 'lucide-react'

import {
  Button,
  Card,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/common'
import { useProjects } from '../context/ProjectsContext'
import ProjectFormDrawer from '../components/ProjectFormDrawer'
import type { ProjectPriority, ProjectStatus } from '../types/project'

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

const tabs = [
  { id: 'overview', label: 'Overview', icon: BriefcaseBusiness },
  { id: 'requirements', label: 'Requirements', icon: ClipboardList },
  { id: 'architecture', label: 'Architecture', icon: Network },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'documents', label: 'Documents', icon: FileText },
]

function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { getProject, updateProject } = useProjects()
  const project = projectId ? getProject(projectId) : undefined
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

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

  const objectives = [
    `Deliver ${project.name} in line with the defined project scope.`,
    `Coordinate ${project.sponsor || 'key stakeholders'} and project execution.`,
    'Track architecture, security, and delivery decisions in one workspace.',
  ]

  return (
    <div className="mx-auto max-w-[1600px]">
      {/* Breadcrumb */}
      <div className="mb-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-[#676879] hover:text-[#0073ea]"
        >
          <ArrowLeft size={15} />
          Back to Projects
        </Link>
      </div>

      {/* Project heading */}
      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <Button
            variant="secondary"
            leftIcon={<Pencil size={15} />}
            onClick={() => setIsEditOpen(true)}
          >
            Edit Project
          </Button>
        }
      />

      {/* Project metadata */}
      <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border border-[#d0d4e4] bg-white px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9699a6]">Project ID</span>
          <span className="text-sm font-medium text-[#323338]">
            {project.id}
          </span>
        </div>

        <div className="hidden h-5 w-px bg-[#e6e9ef] sm:block" />

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9699a6]">Status</span>
          <StatusBadge
            label={project.status}
            tone={statusTone[project.status]}
          />
        </div>

        <div className="hidden h-5 w-px bg-[#e6e9ef] sm:block" />

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9699a6]">Priority</span>
          <StatusBadge
            label={project.priority}
            tone={priorityTone[project.priority]}
          />
        </div>

        <div className="hidden h-5 w-px bg-[#e6e9ef] sm:block" />

        <div className="flex items-center gap-2 text-sm text-[#676879]">
          <Users size={15} />
          {project.owner}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 overflow-x-auto border-b border-[#d0d4e4]">
        <div className="flex min-w-max items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? 'border-[#0073ea] font-semibold text-[#0073ea]'
                    : 'border-transparent text-[#676879] hover:text-[#323338]'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
          <div className="space-y-6">
            <Card>
              <h2 className="font-semibold text-[#323338]">
                Project Overview
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#676879]">
                {project.description || 'No description provided yet.'}
              </p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#323338]">
                  Objectives
                </h3>

                <ul className="mt-3 space-y-3">
                  {objectives.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-3 text-sm text-[#676879]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0073ea]" />
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card>
              <div className="mb-4 flex items-center gap-2">
                <Activity size={17} className="text-[#676879]" />
                <h2 className="font-semibold text-[#323338]">
                  Recent Activity
                </h2>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#0073ea]" />
                <div>
                  <p className="text-sm font-medium text-[#323338]">
                    Project information updated
                  </p>
                  <p className="mt-1 text-xs text-[#9699a6]">
                    {project.updatedAt}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#00c875]" />
                <div>
                  <p className="text-sm font-medium text-[#323338]">
                    Project workspace created
                  </p>
                  <p className="mt-1 text-xs text-[#9699a6]">
                    {project.startDate || 'Start date not set'}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h2 className="mb-4 font-semibold text-[#323338]">
                Project Information
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users size={16} className="mt-0.5 text-[#9699a6]" />
                  <div>
                    <p className="text-xs text-[#9699a6]">Project Owner</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.owner}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness
                    size={16}
                    className="mt-0.5 text-[#9699a6]"
                  />
                  <div>
                    <p className="text-xs text-[#9699a6]">Business Sponsor</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.sponsor || 'Not specified'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={16} className="mt-0.5 text-[#9699a6]" />
                  <div>
                    <p className="text-xs text-[#9699a6]">Start Date</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.startDate || 'Not set'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 size={16} className="mt-0.5 text-[#9699a6]" />
                  <div>
                    <p className="text-xs text-[#9699a6]">Target Date</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.targetDate || 'Not set'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#e6e9ef] pt-3">
                  <p className="text-xs text-[#9699a6]">Last Updated</p>
                  <p className="mt-1 text-sm text-[#676879]">
                    {project.updatedAt}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <EmptyState
            title={`${tabs.find((tab) => tab.id === activeTab)?.label} workspace`}
            description="This project section will be implemented in its corresponding feature step."
            icon={
              activeTab === 'requirements' ? (
                <ClipboardList size={22} />
              ) : activeTab === 'architecture' ? (
                <Network size={22} />
              ) : activeTab === 'security' ? (
                <ShieldCheck size={22} />
              ) : (
                <FileText size={22} />
              )
            }
          />
        </Card>
      )}

      <ProjectFormDrawer
        isOpen={isEditOpen}
        project={project}
        onClose={() => setIsEditOpen(false)}
        onSubmit={(data) => {
          updateProject(project.id, data)
        }}
      />

      <div className="mt-5 text-xs text-[#9699a6]">
        <FolderKanban className="mr-1 inline" size={13} />
        Project information is currently stored in local UI state.
      </div>
    </div>
  )
}

export default ProjectDetailsPage
