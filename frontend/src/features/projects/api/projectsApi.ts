import apiClient from '../../../lib/api/client'

export type ApiProjectStatus =
  | 'draft'
  | 'active'
  | 'on_hold'
  | 'completed'
  | 'cancelled'

export type ApiProjectPriority =
  | 'low'
  | 'medium'
  | 'high'
  | 'critical'

export interface ApiProject {
  id: string
  code: string
  name: string
  description: string | null
  status: ApiProjectStatus
  priority: ApiProjectPriority
  owner: string
  sponsor: string | null
  start_date: string | null
  target_date: string | null
  created_at: string
  updated_at: string
}

export interface CreateProjectRequest {
  name: string
  description?: string | null
  status?: ApiProjectStatus
  priority?: ApiProjectPriority
  owner: string
  sponsor?: string | null
  start_date?: string | null
  target_date?: string | null
}

export interface UpdateProjectRequest {
  name?: string
  description?: string | null
  status?: ApiProjectStatus
  priority?: ApiProjectPriority
  owner?: string
  sponsor?: string | null
  start_date?: string | null
  target_date?: string | null
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  skip: number
  limit: number
}

export interface ProjectQueryParams {
  skip?: number
  limit?: number
  search?: string
  status?: ApiProjectStatus
  priority?: ApiProjectPriority
}

const PROJECTS_ENDPOINT = '/projects'

export const projectsApi = {
  async list(
    params: ProjectQueryParams = {},
  ): Promise<PaginatedResponse<ApiProject>> {
    const response = await apiClient.get<
      PaginatedResponse<ApiProject>
    >(PROJECTS_ENDPOINT, { params })

    return response.data
  },

  async getById(projectId: string): Promise<ApiProject> {
    const response = await apiClient.get<ApiProject>(
      `${PROJECTS_ENDPOINT}/${projectId}`,
    )

    return response.data
  },

  async create(data: CreateProjectRequest): Promise<ApiProject> {
    const response = await apiClient.post<ApiProject>(
      PROJECTS_ENDPOINT,
      data,
    )

    return response.data
  },

  async update(
    projectId: string,
    data: UpdateProjectRequest,
  ): Promise<ApiProject> {
    const response = await apiClient.patch<ApiProject>(
      `${PROJECTS_ENDPOINT}/${projectId}`,
      data,
    )

    return response.data
  },

  async delete(projectId: string): Promise<void> {
    await apiClient.delete(`${PROJECTS_ENDPOINT}/${projectId}`)
  },
}
