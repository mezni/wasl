import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { projectsApi } from '../api/projectsApi'
import type {
  CreateProjectPayload,
  Project,
  UpdateProjectPayload,
} from '../types/project'
import { ProjectsContext } from './projectsContext'

function getErrorMessage(error: unknown): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error &&
    typeof (error as { response?: { data?: { detail?: unknown } } }).response?.data
      ?.detail === 'string'
  ) {
    return (error as { response: { data: { detail: string } } }).response.data.detail
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Unable to load projects. Please check the API connection and try again.'
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refreshProjects = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await projectsApi.getAll()
      setProjects(data)
    } catch (err) {
      setProjects([])
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshProjects()
  }, [refreshProjects])

  const getProject = (id: string) => projects.find((project) => project.id === id)

  const addProject = async (projectData: CreateProjectPayload) => {
    const created = await projectsApi.create(projectData)
    setProjects((current) => [created, ...current])
    return created
  }

  const updateProject = async (id: string, updates: UpdateProjectPayload) => {
    const updated = await projectsApi.update(id, updates)
    setProjects((current) =>
      current.map((project) => (project.id === id ? updated : project)),
    )
    return updated
  }

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        loading,
        error,
        refreshProjects,
        getProject,
        addProject,
        updateProject,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}
