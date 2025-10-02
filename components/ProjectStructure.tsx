"use client";

import React, { useState } from "react";
import { Folder, File, ChevronDown } from "lucide-react";
import { ProjectStructureItem } from "@/@types/project";

interface OpenFoldersInterface {
  [key: string]: boolean;
}

const ProjectStructure = ({
  structure,
}: {
  structure: ProjectStructureItem;
}) => {
  const [openFolders, setOpenFolders] = useState<OpenFoldersInterface>({});
  const toggleFolder = (path: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const renderStructure = (item: ProjectStructureItem, path = "") => {
    if (!item) {
      console.error("Undefined item in project structure");
      return null;
    }

    const currentPath = `${path}/${item.name}`;
    const isOpen = openFolders[currentPath];

    if (item.type === "file") {
      return (
        <div
          key={currentPath}
          className="flex items-center py-1"
          style={{ paddingLeft: `${path.split("/").length * 1.5}rem` }}
        >
          <File className="w-4 h-4 mr-2 text-gray-500" />
          <span className="text-sm">{item.name}</span>
        </div>
      );
    }

    return (
      <div key={currentPath}>
        <div
          className="flex items-center py-1 cursor-pointer hover:bg-gray-100"
          style={{
            paddingLeft:
              item.name !== "root"
                ? `${path.split("/").length * 1.5}rem`
                : "1rem",
          }}
          onClick={() => toggleFolder(currentPath)}
        >
          <ChevronDown
            className={`w-4 h-4 mr-1 text-gray-500 transition-all duration-300 ${
              isOpen ? "rotate-0" : "-rotate-90"
            }`}
          />
          <Folder className="w-4 h-4 mr-2 text-blue-500" />
          <span className="text-sm font-medium">{item.name}</span>
        </div>
        {isOpen && item.children && (
          <div>
            {item.children.map((child) => renderStructure(child, currentPath))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-w-xs">
      <h2 className="text-2xl font-semibold mb-4">Project Brief</h2>
      <div className="rounded-md dark:text-gray-300 overflow-x-scroll">
        {structure ? renderStructure(structure) : <p>No structure available</p>}
      </div>
    </div>
  );
};

export default ProjectStructure;
