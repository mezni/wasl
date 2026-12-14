export type ProjectStatus =
  | 'Planning'
  | 'In Progress'
  | 'On Hold'
  | 'Completed'

export type ProjectPriority = 'Low' | 'Medium' | 'High' | 'Critical'

export interface Project {
  id: string
  name: string
  description: string
  owner: string
  sponsor: string
  status: ProjectStatus
  priority: ProjectPriority
  startDate: string
  targetDate: string
  updatedAt: string
}
