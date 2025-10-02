export interface ProjectStructureItem {
  name: string;
  type: "folder" | "file";
  children?: ProjectStructureItem[];
}

export interface ProjectFile {
  name: string;
  content: string;
  id?: string;
  projectId?: string;
  type?: "file" | "folder";
  children?: Array<ProjectData["files"][0]>;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProjectData {
  title: string;
  tags: string[];
  desc: string;
  link: string;
  brief: string;
  projectStructure: ProjectStructureItem;
  files: ProjectFile[];
}
