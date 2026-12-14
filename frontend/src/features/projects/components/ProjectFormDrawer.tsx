import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

import Button from '../../../components/common/Button'
import type {
  Project,
  ProjectPriority,
  ProjectStatus,
} from '../types/project'

interface ProjectFormDrawerProps {
  isOpen: boolean
  project?: Project
  onClose: () => void
  onSubmit: (data: Omit<Project, 'id' | 'updatedAt'>) => void
}

interface FormValues {
  name: string
  description: string
  owner: string
  sponsor: string
  status: ProjectStatus
  priority: ProjectPriority
  startDate: string
  targetDate: string
}

const emptyForm: FormValues = {
  name: '',
  description: '',
  owner: '',
  sponsor: '',
  status: 'Planning',
  priority: 'Medium',
  startDate: '',
  targetDate: '',
}

const fieldClass =
  'mt-1 w-full rounded-md border border-[#D0D4E4] bg-white px-3 py-2 text-sm text-[#323338] outline-none focus:border-[#0073EA] focus:ring-2 focus:ring-[#0073EA]/10'

const labelClass = 'block text-sm font-medium text-[#323338]'

function getInitialForm(project?: Project): FormValues {
  if (!project) return emptyForm

  return {
    name: project.name,
    description: project.description,
    owner: project.owner,
    sponsor: project.sponsor,
    status: project.status,
    priority: project.priority,
    startDate: project.startDate,
    targetDate: project.targetDate,
  }
}

interface DrawerContentProps {
  project?: Project
  onClose: () => void
  onSubmit: (data: Omit<Project, 'id' | 'updatedAt'>) => void
}

function ProjectFormDrawerContent({
  project,
  onClose,
  onSubmit,
}: DrawerContentProps) {
  const [form, setForm] = useState<FormValues>(() => getInitialForm(project))
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const updateField = (field: keyof FormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Project name is required.'
    }

    if (!form.owner.trim()) {
      nextErrors.owner = 'Project owner is required.'
    }

    if (
      form.startDate &&
      form.targetDate &&
      form.targetDate < form.startDate
    ) {
      nextErrors.targetDate = 'Target date cannot be before the start date.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) return

    onSubmit({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      owner: form.owner.trim(),
      sponsor: form.sponsor.trim(),
    })

    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/30"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-[#E6E9EF] px-6 py-4">
          <div>
            <h2
              id="project-drawer-title"
              className="text-lg font-semibold text-[#323338]"
            >
              {project ? 'Edit project' : 'Create project'}
            </h2>
            <p className="mt-1 text-sm text-[#676879]">
              Enter the project information below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-md p-2 text-[#676879] hover:bg-[#F6F7FB]"
          >
            <X size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            <div>
              <label htmlFor="project-name" className={labelClass}>
                Project name *
              </label>
              <input
                id="project-name"
                className={fieldClass}
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="e.g. Customer Portal"
                autoFocus
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[#E2445C]">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="project-description" className={labelClass}>
                Description
              </label>
              <textarea
                id="project-description"
                rows={3}
                className={fieldClass}
                value={form.description}
                onChange={(event) =>
                  updateField('description', event.target.value)
                }
                placeholder="Describe the project purpose and scope..."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="project-owner" className={labelClass}>
                  Project owner *
                </label>
                <input
                  id="project-owner"
                  className={fieldClass}
                  value={form.owner}
                  onChange={(event) => updateField('owner', event.target.value)}
                  placeholder="Owner name"
                />
                {errors.owner && (
                  <p className="mt-1 text-xs text-[#E2445C]">
                    {errors.owner}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="project-sponsor" className={labelClass}>
                  Business sponsor
                </label>
                <input
                  id="project-sponsor"
                  className={fieldClass}
                  value={form.sponsor}
                  onChange={(event) =>
                    updateField('sponsor', event.target.value)
                  }
                  placeholder="Sponsor or department"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="project-status" className={labelClass}>
                  Status
                </label>
                <select
                  id="project-status"
                  className={fieldClass}
                  value={form.status}
                  onChange={(event) =>
                    updateField('status', event.target.value)
                  }
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>On Hold</option>
                  <option>Completed</option>
                </select>
              </div>

              <div>
                <label htmlFor="project-priority" className={labelClass}>
                  Priority
                </label>
                <select
                  id="project-priority"
                  className={fieldClass}
                  value={form.priority}
                  onChange={(event) =>
                    updateField('priority', event.target.value)
                  }
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="project-start-date" className={labelClass}>
                  Start date
                </label>
                <input
                  id="project-start-date"
                  type="date"
                  className={fieldClass}
                  value={form.startDate}
                  onChange={(event) =>
                    updateField('startDate', event.target.value)
                  }
                />
              </div>

              <div>
                <label htmlFor="project-target-date" className={labelClass}>
                  Target date
                </label>
                <input
                  id="project-target-date"
                  type="date"
                  className={fieldClass}
                  value={form.targetDate}
                  onChange={(event) =>
                    updateField('targetDate', event.target.value)
                  }
                />
                {errors.targetDate && (
                  <p className="mt-1 text-xs text-[#E2445C]">
                    {errors.targetDate}
                  </p>
                )}
              </div>
            </div>
          </div>

          <footer className="flex justify-end gap-3 border-t border-[#E6E9EF] px-6 py-4">
            <Button variant="secondary" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {project ? 'Save changes' : 'Create project'}
            </Button>
          </footer>
        </form>
      </section>
    </div>
  )
}

export default function ProjectFormDrawer({
  isOpen,
  project,
  onClose,
  onSubmit,
}: ProjectFormDrawerProps) {
  if (!isOpen) return null

  return (
    <ProjectFormDrawerContent
      project={project}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  )
}
