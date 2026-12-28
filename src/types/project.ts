export type Project = {
  id: string;
  name: string;
  description: string;
  progress: number;
  deadline: string;
  tasks: number;
  tone: string;
  members: string[];
};

export type NewProject = Omit<Project, "id">;
