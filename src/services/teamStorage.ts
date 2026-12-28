import { initialTeam } from "../data/team";
import type { TeamMember } from "../types/team";

const STORAGE_KEY = "devhsarp_team";

export function loadTeam(): TeamMember[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return initialTeam;

  try {
    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every(isTeamMember)) return parsed;
    console.error("Saved team data has an unexpected shape. Using demo members.");
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.error("Saved team data is invalid JSON. Using demo members.", error);
  }
  return initialTeam;
}

export function saveTeam(team: TeamMember[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
}

function isTeamMember(value: unknown): value is TeamMember {
  if (typeof value !== "object" || value === null) return false;
  const member = value as Record<string, unknown>;
  return (
    typeof member.id === "string" &&
    typeof member.name === "string" &&
    typeof member.email === "string" &&
    typeof member.role === "string" &&
    typeof member.availability === "string" &&
    typeof member.tasks === "number" &&
    typeof member.completion === "number"
  );
}
