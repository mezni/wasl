import {
  CalendarDays,
  CircleUserRound,
  Building2,
  Flag,
  Clock3,
  Activity,
} from 'lucide-react'

import Card from '../../../components/common/Card'
import StatusBadge from '../../../components/common/StatusBadge'
import type { Project, ProjectStatus } from '../types/project'

interface ProjectOverviewProps {
  project: Project
}

const statusTone: Record<
  ProjectStatus,
  'primary' | 'warning' | 'success' | 'neutral'
> = {
  'In Progress': 'primary',
  Planning: 'warning',
  Completed: 'success',
  'On Hold': 'neutral',
}

const activities = [
  {
    title: 'Project workspace created',
    description: 'The project workspace was initialized.',
    date: 'Recently',
  },
  {
    title: 'Project information updated',
    description: 'Project details were reviewed.',
    date: 'Recently',
  },
]

function formatDate(date: string) {
  if (!date) return 'Not defined'

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function ProjectOverview({
  project,
}: ProjectOverviewProps) {
  return (
    <div className="space-y-6 py-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-[#0073EA]">
              <CircleUserRound size={20} />
            </div>
            <div>
              <p className="text-xs text-[#676879]">Project owner</p>
              <p className="mt-1 text-sm font-semibold text-[#323338]">
                {project.owner}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
              <Building2 size={20} />
            </div>
            <div>
              <p className="text-xs text-[#676879]">Business sponsor</p>
              <p className="mt-1 text-sm font-semibold text-[#323338]">
                {project.sponsor || 'Not assigned'}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
              <CalendarDays size={20} />
            </div>
            <div>
              <p className="text-xs text-[#676879]">Start date</p>
              <p className="mt-1 text-sm font-semibold text-[#323338]">
                {formatDate(project.startDate)}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <Flag size={20} />
            </div>
            <div>
              <p className="text-xs text-[#676879]">Target date</p>
              <p className="mt-1 text-sm font-semibold text-[#323338]">
                {formatDate(project.targetDate)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold text-[#323338]">
              Project information
            </h3>
            <StatusBadge label={project.status} tone={statusTone[project.status]} />
          </div>

          <p className="text-sm leading-6 text-[#676879]">
            {project.description || 'No project description has been added.'}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E6E9EF] pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#676879]">Project ID</p>
              <p className="mt-1 text-sm font-medium text-[#323338]">
                {project.id}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#676879]">Priority</p>
              <p className="mt-1 text-sm font-medium text-[#323338]">
                {project.priority}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#676879]">Last updated</p>
              <p className="mt-1 text-sm font-medium text-[#323338]">
                {formatDate(project.updatedAt)}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#676879]">Target date</p>
              <p className="mt-1 text-sm font-medium text-[#323338]">
                {formatDate(project.targetDate)}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-2">
            <Activity size={18} className="text-[#676879]" />
            <h3 className="font-semibold text-[#323338]">
              Recent activity
            </h3>
          </div>

          <div className="space-y-5">
            {activities.map((activity, index) => (
              <div key={activity.title} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#0073EA]" />
                  {index !== activities.length - 1 && (
                    <span className="mt-2 h-10 w-px bg-[#E6E9EF]" />
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium text-[#323338]">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-[#676879]">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-xs text-[#92929D]">
                    <Clock3 size={11} className="mr-1 inline" />
                    {activity.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
