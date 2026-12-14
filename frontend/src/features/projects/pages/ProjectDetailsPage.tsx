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

const projectData = {
  'PRJ-001': {
    id: 'PRJ-001',
    name: 'Customer Portal',
    description:
      'A digital customer self-service platform that allows customers to manage their accounts, access services, and communicate with support teams.',
    status: 'In Progress',
    priority: 'High',
    owner: 'Mohamed Ali',
    sponsor: 'Business Operations',
    startDate: 'December 1, 2026',
    targetDate: 'March 31, 2027',
    lastUpdated: 'December 14, 2026',
    objectives: [
      'Provide a unified customer experience.',
      'Reduce manual customer service activities.',
      'Integrate with existing enterprise systems.',
    ],
  },
  'PRJ-002': {
    id: 'PRJ-002',
    name: 'AI Knowledge Assistant',
    description:
      'An enterprise knowledge assistant using retrieval-augmented generation to help employees find trusted organizational information.',
    status: 'Planning',
    priority: 'Critical',
    owner: 'Mohamed Ali',
    sponsor: 'Technology Office',
    startDate: 'December 10, 2026',
    targetDate: 'April 30, 2027',
    lastUpdated: 'December 13, 2026',
    objectives: [
      'Improve access to enterprise knowledge.',
      'Provide source-grounded answers.',
      'Apply security and governance controls to AI interactions.',
    ],
  },
  'PRJ-003': {
    id: 'PRJ-003',
    name: 'Payment Modernization',
    description:
      'Modernize payment services to improve reliability, scalability, and integration with external payment providers.',
    status: 'Completed',
    priority: 'High',
    owner: 'Sarah Johnson',
    sponsor: 'Finance',
    startDate: 'June 1, 2026',
    targetDate: 'December 10, 2026',
    lastUpdated: 'December 10, 2026',
    objectives: [
      'Modernize payment processing capabilities.',
      'Improve transaction reliability.',
      'Simplify external payment integrations.',
    ],
  },
  'PRJ-004': {
    id: 'PRJ-004',
    name: 'Enterprise Data Platform',
    description:
      'A centralized data platform to improve enterprise data integration, quality, and analytics capabilities.',
    status: 'On Hold',
    priority: 'Medium',
    owner: 'David Chen',
    sponsor: 'Data Office',
    startDate: 'November 1, 2026',
    targetDate: 'June 30, 2027',
    lastUpdated: 'December 8, 2026',
    objectives: [
      'Centralize data integration.',
      'Improve data quality and governance.',
      'Enable trusted enterprise analytics.',
    ],
  },
  'PRJ-005': {
    id: 'PRJ-005',
    name: 'Supplier Integration',
    description:
      'An integration platform to exchange business information securely with external suppliers.',
    status: 'In Progress',
    priority: 'Low',
    owner: 'Sarah Johnson',
    sponsor: 'Procurement',
    startDate: 'October 1, 2026',
    targetDate: 'May 31, 2027',
    lastUpdated: 'December 7, 2026',
    objectives: [
      'Standardize supplier integrations.',
      'Improve data exchange reliability.',
      'Reduce manual integration effort.',
    ],
  },
}

type ProjectStatus = 'In Progress' | 'Planning' | 'Completed' | 'On Hold'
type ProjectPriority = 'Critical' | 'High' | 'Medium' | 'Low'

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
  const { projectId } = useParams()
  const [activeTab, setActiveTab] = useState('overview')

  const project = projectId
    ? projectData[projectId as keyof typeof projectData]
    : undefined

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
            disabled
            title="Project editing will be available in Step 9"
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
            tone={statusTone[project.status as ProjectStatus]}
          />
        </div>

        <div className="hidden h-5 w-px bg-[#e6e9ef] sm:block" />

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9699a6]">Priority</span>
          <StatusBadge
            label={project.priority}
            tone={priorityTone[project.priority as ProjectPriority]}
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
                {project.description}
              </p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#323338]">
                  Objectives
                </h3>

                <ul className="mt-3 space-y-3">
                  {project.objectives.map((objective) => (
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
                    {project.lastUpdated}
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
                    {project.startDate}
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
                      {project.sponsor}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={16} className="mt-0.5 text-[#9699a6]" />
                  <div>
                    <p className="text-xs text-[#9699a6]">Start Date</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.startDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 size={16} className="mt-0.5 text-[#9699a6]" />
                  <div>
                    <p className="text-xs text-[#9699a6]">Target Date</p>
                    <p className="mt-1 text-sm font-medium text-[#323338]">
                      {project.targetDate}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#e6e9ef] pt-3">
                  <p className="text-xs text-[#9699a6]">Last Updated</p>
                  <p className="mt-1 text-sm text-[#676879]">
                    {project.lastUpdated}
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

      <div className="mt-5 text-xs text-[#9699a6]">
        <FolderKanban className="mr-1 inline" size={13} />
        Project information is currently illustrative mock data.
      </div>
    </div>
  )
}

export default ProjectDetailsPage
