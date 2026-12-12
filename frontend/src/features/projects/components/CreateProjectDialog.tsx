
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { createProject } from "../data/project-store";
import type { ProjectType } from "@/features/dashboard/types/project";

type CreateProjectDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const projectTypes: { label: string; value: ProjectType }[] = [
  { label: "Web application", value: "web_application" },
  { label: "Mobile application", value: "mobile_application" },
  { label: "API / Backend", value: "api_backend" },
  { label: "Data platform", value: "data_platform" },
  { label: "AI / Machine Learning", value: "ai_ml" },
  { label: "Enterprise solution", value: "enterprise_solution" },
  { label: "Other", value: "other" },
];

export default function CreateProjectDialog({
  open,
  onOpenChange,
}: CreateProjectDialogProps) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<ProjectType | "">("");
  const [error, setError] = useState("");

  function resetForm() {
    setName("");
    setDescription("");
    setType("");
    setError("");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) resetForm();
    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedDescription = description.trim();

    if (normalizedName.length < 3 || normalizedName.length > 100) {
      setError("Project name must contain between 3 and 100 characters.");
      return;
    }

    if (normalizedDescription.length > 500) {
      setError("Description cannot exceed 500 characters.");
      return;
    }

    if (!type) {
      setError("Please select a project type.");
      return;
    }

    const project = createProject({
      name: normalizedName,
      description: normalizedDescription,
      type,
    });

    handleOpenChange(false);
    toast.success("Project created successfully.");

    // Project details will be implemented in FE-08.
    navigate("/projects", {
      state: { createdProjectId: project.id },
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create project</DialogTitle>
          <DialogDescription>
            Create a workspace for your solution design.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="project-name"
              className="text-sm font-medium text-slate-700"
            >
              Project name <span className="text-red-500">*</span>
            </label>

            <input
              id="project-name"
              autoFocus
              required
              minLength={3}
              maxLength={100}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              placeholder="e.g. Customer Portal"
              className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="text-xs text-slate-400">
              Between 3 and 100 characters.
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="project-description"
              className="text-sm font-medium text-slate-700"
            >
              Description
            </label>

            <textarea
              id="project-description"
              maxLength={500}
              rows={3}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setError("");
              }}
              placeholder="Describe the purpose of this project..."
              className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="text-right text-xs text-slate-400">
              {description.length}/500
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="project-type"
              className="text-sm font-medium text-slate-700"
            >
              Project type <span className="text-red-500">*</span>
            </label>

            <select
              id="project-type"
              required
              value={type}
              onChange={(event) => {
                setType(event.target.value as ProjectType | "");
                setError("");
              }}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="" disabled>
                Select project type
              </option>

              {projectTypes.map((projectType) => (
                <option
                  key={projectType.value}
                  value={projectType.value}
                >
                  {projectType.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <DialogFooter>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create project
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

