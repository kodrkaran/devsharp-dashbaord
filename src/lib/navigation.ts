import {
  Archive,
  CalendarDays,
  Grid2X2,
  ListChecks,
  Mail,
  Settings,
  Users,
} from "lucide-react";

export const topNavigation = [
  ["overview", "Overview"],
  ["activity", "Activity"],
  ["manage", "Manage"],
  ["program", "Program"],
  ["account", "Account"],
  ["reports", "Reports"],
] as const;

export const railNavigation = [
  ["dashboard", Grid2X2, "Dashboard"],
  ["calendar", CalendarDays, "Calendar"],
  ["messages", Mail, "Messages"],
  ["tasks", ListChecks, "Tasks"],
  ["team", Users, "Team"],
  ["resources", Archive, "Resources"],
  ["settings", Settings, "Settings"],
] as const;
