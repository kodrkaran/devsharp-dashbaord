import { initialProjects } from "../data/projects";
import type { Project } from "../types/project";

const STORAGE_KEY = "devhsarp_projects";

export function loadProjects(): Project[] {
  const savedProjects = localStorage.getItem(STORAGE_KEY);
  if (!savedProjects) return initialProjects;

  try {
    const parsed: unknown = JSON.parse(savedProjects);
    if (Array.isArray(parsed) && parsed.every(isProject)) return parsed;
    console.error("Saved project data has an unexpected shape. Using demo projects.");
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.error("Saved project data is invalid JSON. Using demo projects.", error);
  }

  return initialProjects;
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function isProject(value: unknown): value is Project {
  if (typeof value !== "object" || value === null) return false;
  const project = value as Record<string, unknown>;
  return (
    typeof project.id === "string" &&
    typeof project.name === "string" &&
    typeof project.description === "string" &&
    typeof project.progress === "number" &&
    typeof project.deadline === "string" &&
    typeof project.tasks === "number" &&
    typeof project.tone === "string" &&
    Array.isArray(project.members) &&
    project.members.every((member) => typeof member === "string")
  );
}
