import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

import { mockProjects } from '../data/mockProjects'
import type { Project } from '../types/project'

interface ProjectsContextValue {
  projects: Project[]
  getProject: (id: string) => Project | undefined
  addProject: (project: Omit<Project, 'id' | 'updatedAt'>) => Project
  updateProject: (
    id: string,
    updates: Omit<Project, 'id' | 'updatedAt'>,
  ) => void
}

const ProjectsContext = createContext<ProjectsContextValue | undefined>(
  undefined,
)

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(mockProjects)

  const getProject = (id: string) =>
    projects.find((project) => project.id === id)

  const addProject = (projectData: Omit<Project, 'id' | 'updatedAt'>) => {
    const highestId = projects.reduce((highest, project) => {
      const numericId = Number(project.id.replace('PRJ-', ''))
      return Math.max(highest, numericId)
    }, 0)

    const newProject: Project = {
      ...projectData,
      id: `PRJ-${String(highestId + 1).padStart(3, '0')}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    }

    setProjects((current) => [newProject, ...current])

    return newProject
  }

  const updateProject = (
    id: string,
    updates: Omit<Project, 'id' | 'updatedAt'>,
  ) => {
    setProjects((current) =>
      current.map((project) =>
        project.id === id
          ? {
              ...project,
              ...updates,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : project,
      ),
    )
  }

  return (
    <ProjectsContext.Provider
      value={{ projects, getProject, addProject, updateProject }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const context = useContext(ProjectsContext)

  if (!context) {
    throw new Error('useProjects must be used within ProjectsProvider')
  }

  return context
}
