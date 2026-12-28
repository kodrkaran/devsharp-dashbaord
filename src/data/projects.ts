import type { Project } from "../types/project";

export const initialProjects: Project[] = [
  { id: "PRJ-001", name: "Mobile Application", description: "Mobile app redesign and checkout flow", progress: 72, deadline: "Dec 28", tasks: 18, tone: "amber", members: ["Karan", "Priya", "Rahul"] },
  { id: "PRJ-002", name: "Website Refresh", description: "Corporate site and landing pages", progress: 88, deadline: "Dec 22", tasks: 12, tone: "coral", members: ["Karan", "Aman", "Neha"] },
  { id: "PRJ-003", name: "Brand System", description: "Identity guidelines and asset library", progress: 64, deadline: "Jan 05", tasks: 9, tone: "dark", members: ["Priya", "Arjun", "Neha"] },
  { id: "PRJ-004", name: "CRM Rollout", description: "Sales workspace and reporting", progress: 41, deadline: "Jan 18", tasks: 24, tone: "green", members: ["Rahul", "Arjun", "Karan"] },
];
