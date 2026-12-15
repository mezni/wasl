import { createContext } from 'react'

import type {
  CreateProjectPayload,
  Project,
  UpdateProjectPayload,
} from '../types/project'

export interface ProjectsContextValue {
  projects: Project[]
  loading: boolean
  error: string | null
  refreshProjects: () => Promise<void>
  getProject: (id: string) => Project | undefined
  addProject: (project: CreateProjectPayload) => Promise<Project>
  updateProject: (id: string, updates: UpdateProjectPayload) => Promise<Project>
}

export const ProjectsContext = createContext<ProjectsContextValue | undefined>(
  undefined,
)
