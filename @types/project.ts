export interface ProjectStructureItem {
  name: string;
  type: "folder" | "file";
  children?: ProjectStructureItem[];
}

export interface ProjectFile {
  name: string;
  content: string;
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

