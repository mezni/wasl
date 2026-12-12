
import type { ProjectStatus } from "../types/project";

const statusConfig: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-slate-100 text-slate-700",
  },
  in_progress: {
    label: "In progress",
    className: "bg-blue-50 text-blue-700",
  },
  completed: {
    label: "Completed",
    className: "bg-green-50 text-green-700",
  },
  archived: {
    label: "Archived",
    className: "bg-amber-50 text-amber-700",
  },
};

export default function ProjectStatusBadge({
  status,
}: {
  status: ProjectStatus;
}) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}

