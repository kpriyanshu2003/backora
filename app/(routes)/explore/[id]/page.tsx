import { Badge } from "@/components/ui/badge";
import ProjectStructure from "@/components/ProjectStructure";
import ProjectBrief from "@/components/ProjectBrief";
import CodeViewer from "@/components/CodeViewer";
import { getProject } from "@/actions/project";
import { ProjectData } from "@/@types/project";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface ProjectPageProps {
  params: {
    id: string;
  };
}

const emptyProject: ProjectData = {
  title: "",
  tags: [],
  desc: "",
  link: "",
  brief: "",
  projectStructure: { name: "root", type: "folder", children: [] },
  files: [],
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const data = await getProject((await params).id);

  if (!data.success)
    return <div>Error: {data.message || "Failed to fetch project"}</div>;

  const project = data.data || emptyProject;
  if (!project) return <div>No project data available</div>;

  return (
    <div className="container mx-auto my-7 p-4">
      <div className="text-3xl font-bold flex gap-3 items-center">
        <Link href={"/explore"}>
          <ChevronLeft size={30} />
        </Link>
        <span>{project.title}</span>
      </div>

      <div className="mt-5">
        {project.tags.map((tag: string) => (
          <Badge key={tag} className="mr-2">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-8 flex flex-col">
        <div className="my-5 flex gap-6 min-h-48">
          <ProjectStructure structure={project.projectStructure} />
          <ProjectBrief brief={project.brief} />
        </div>
        <h2 className="text-3xl py-4 font-semibold">Code Walkthrough</h2>
        {project.files && project.files.length > 0 ? (
          <CodeViewer files={project.files} />
        ) : (
          <p>No files available for this project.</p>
        )}
      </div>
    </div>
  );
};

export default ProjectPage;
