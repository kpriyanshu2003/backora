"use server";

import prisma from "@/prisma/prisma";

interface ProjectStructureItem {
  name: string;
  type: "folder" | "file";
  children?: ProjectStructureItem[];
}

interface ProjectFile {
  name: string;
  content: string;
}

interface ProjectData {
  title: string;
  languages: string;
  desc: string;
  link: string;
  brief: string;
  projectStructure: ProjectStructureItem;
  files: ProjectFile[];
}

// Helper function to recursively create project structure
async function createProjectStructure(
  tx: any, // Transaction object
  projectId: string,
  structure: ProjectStructureItem,
  parentId?: string
) {
  const createdStructure = await tx.projectStructure.create({
    data: {
      projectId,
      name: structure.name,
      type: structure.type,
      parentId,
    },
  });

  // If it has children, create them recursively
  if (structure.children && structure.children.length > 0) {
    for (const child of structure.children) {
      await createProjectStructure(tx, projectId, child, createdStructure.id);
    }
  }

  return createdStructure;
}

export async function addProject(data: ProjectData) {
  try {
    // Start a transaction to ensure data consistency
    const result = await prisma.$transaction(async (tx) => {
      // Create the main project
      const project = await tx.project.create({
        data: {
          title: data.title,
          languages: data.languages,
          desc: data.desc,
          link: data.link,
          brief: data.brief,
        },
      });

      // Create project structure
      await createProjectStructure(tx, project.id, data.projectStructure);

      // Create project files
      if (data.files && data.files.length > 0) {
        await tx.projectFile.createMany({
          data: data.files.map((file) => ({
            projectId: project.id,
            name: file.name,
            content: file.content,
          })),
        });
      }

      return project;
    });

    return {
      success: true,
      message: "Project added successfully",
      data: result,
    };
  } catch (error) {
    console.error("Error adding project:", error);
    return { success: false, message: "Failed to add project" };
  }
}

export async function getProject(id: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        structure: {
          orderBy: { createdAt: "asc" },
        },
        files: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!project) {
      return { success: false, message: "Project not found" };
    }

    // Helper function to rebuild nested structure
    const buildNestedStructure = (
      items: any[],
      parentId: string | null = null
    ): ProjectStructureItem[] => {
      return items
        .filter((item) => item.parentId === parentId)
        .map((item) => ({
          name: item.name,
          type: item.type,
          children:
            item.type === "folder"
              ? buildNestedStructure(items, item.id)
              : undefined,
        }));
    };

    // Rebuild the nested project structure
    const nestedStructure = buildNestedStructure(project.structure);
    const rootStructure = nestedStructure[0] || {
      name: "root",
      type: "folder" as const,
      children: [],
    };

    const formattedProject = {
      ...project,
      projectStructure: rootStructure,
    };

    return { success: true, message: "Project found", data: formattedProject };
  } catch (error) {
    console.error("Error fetching project:", error);
    return { success: false, message: "Failed to fetch project" };
  }
}

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        desc: true,
        languages: true,
        createdAt: true,
      },
    });

    return { success: true, data: projects };
  } catch (error) {
    console.error("Error fetching projects:", error);
    return { success: false, message: "Failed to fetch projects" };
  }
}
