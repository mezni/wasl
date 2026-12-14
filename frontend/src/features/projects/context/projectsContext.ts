import { createContext } from 'react'

import type { Project } from '../types/project'

export interface ProjectsContextValue {
  projects: Project[]
  getProject: (id: string) => Project | undefined
  addProject: (project: Omit<Project, 'id' | 'updatedAt'>) => Project
  updateProject: (
    id: string,
    updates: Omit<Project, 'id' | 'updatedAt'>,
  ) => void
}

export const ProjectsContext = createContext<ProjectsContextValue | undefined>(
  undefined,
)
