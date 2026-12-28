import type { TeamMember } from "../types/team";

export const initialTeam: TeamMember[] = [
  { id: "USR-001", name: "Karan Rao", email: "karan@devhsarp.io", role: "Workspace Owner", availability: "Available", tasks: 38, completion: 94 },
  { id: "USR-002", name: "Priya Kapoor", email: "priya@devhsarp.io", role: "Product Designer", availability: "In a meeting", tasks: 24, completion: 91 },
  { id: "USR-003", name: "Rahul Shah", email: "rahul@devhsarp.io", role: "Frontend Engineer", availability: "Available", tasks: 31, completion: 88 },
  { id: "USR-004", name: "Aman Mehta", email: "aman@devhsarp.io", role: "QA Engineer", availability: "Focus time", tasks: 18, completion: 86 },
];
