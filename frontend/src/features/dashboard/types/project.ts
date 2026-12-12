
export type ProjectStatus =
  | "draft"
  | "in_progress"
  | "completed"
  | "archived";

export type ProjectType =
  | "web_application"
  | "mobile_application"
  | "api_backend"
  | "data_platform"
  | "ai_ml"
  | "enterprise_solution"
  | "other";

export interface Project {
  id: string;
  name: string;
  description: string;
  type?: ProjectType;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProjects: number;
  inProgress: number;
  completed: number;
  drafts: number;
}

