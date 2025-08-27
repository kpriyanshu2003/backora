"use client";

import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Folder,
  File,
  Plus,
  ChevronDown,
  ChevronRight,
  Trash2,
  Save,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface ProjectFile {
  name: string;
  content: string;
}

interface ProjectStructureItem {
  name: string;
  type: "folder" | "file";
  children?: ProjectStructureItem[];
}

interface Project {
  id?: string;
  title: string;
  languages: string;
  desc: string;
  link: string;
  brief: string;
  projectStructure: ProjectStructureItem;
  files: ProjectFile[];
}

interface ApiError {
  error: string;
}

interface ProjectStructureItemProps {
  item: ProjectStructureItem;
  path?: number[];
  onUpdate: (path: string[], value: ProjectStructureItem[]) => void;
  onRemove?: () => void;
  isRoot?: boolean;
}

export default function Create() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [newProject, setNewProject] = useState<Project>({
    title: "",
    languages: "",
    desc: "",
    link: "",
    brief: "",
    projectStructure: { name: "root", type: "folder", children: [] },
    files: [],
  });

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
      const { name, value } = e.target;
      setNewProject((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleFileAdd = useCallback((): void => {
    setNewProject((prev) => ({
      ...prev,
      files: [...prev.files, { name: "", content: "" }],
    }));
  }, []);

  const handleFileChange = useCallback(
    (index: number, field: keyof ProjectFile, value: string): void => {
      setNewProject((prev) => ({
        ...prev,
        files: prev.files.map((file, i) =>
          i === index ? { ...file, [field]: value } : file
        ),
      }));
    },
    []
  );

  const handleFileRemove = useCallback((index: number): void => {
    setNewProject((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  }, []);

  const resetForm = useCallback((): void => {
    setNewProject({
      title: "",
      languages: "",
      desc: "",
      link: "",
      brief: "",
      projectStructure: { name: "root", type: "folder", children: [] },
      files: [],
    });
  }, []);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });

      if (response.ok) {
        resetForm();
        setSuccess("Project added successfully!");
        setTimeout(() => setSuccess(""), 5000);
      } else {
        const errorData: ApiError = await response.json();
        setError(errorData.error || "Failed to add project");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
      console.error("Error submitting project:", err);
    } finally {
      setLoading(false);
    }
  };

  const ProjectStructureItem: React.FC<ProjectStructureItemProps> = ({
    item,
    path = [],
    onUpdate,
    onRemove,
    isRoot = false,
  }) => {
    const [isExpanded, setIsExpanded] = useState<boolean>(true);
    const [newItemName, setNewItemName] = useState<string>("");
    const [showAddControls, setShowAddControls] = useState<boolean>(false);

    const handleToggle = (): void => setIsExpanded(!isExpanded);

    const handleAddItem = (type: "file" | "folder"): void => {
      if (!newItemName.trim()) return;

      const newItem: ProjectStructureItem = {
        name: newItemName.trim(),
        type,
        children: type === "folder" ? [] : undefined,
      };

      onUpdate([...path, "children"], [...(item.children || []), newItem]);
      setNewItemName("");
      setShowAddControls(false);
    };

    const handleRemoveItem = (childIndex: number): void => {
      const updatedChildren = (item.children || []).filter(
        (_, index) => index !== childIndex
      );
      onUpdate([...path, "children"], updatedChildren);
    };

    return (
      <div
        className={`${!isRoot ? "ml-6" : ""} border-l-2 border-gray-200 pl-2`}
      >
        <div className="flex items-center gap-2 py-1">
          {item.type === "folder" ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleToggle}
              className="p-1 h-6 w-6 cursor-pointer"
            >
              {isExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </Button>
          ) : (
            <span className="w-6" />
          )}

          {item.type === "folder" ? (
            <Folder size={16} className="text-blue-500" />
          ) : (
            <File size={16} className="text-gray-500" />
          )}

          <span className="font-medium">{item.name}</span>
          <Badge variant="outline" className="text-xs">
            {item.type}
          </Badge>

          {!isRoot && onRemove && (
            <Button
              variant="ghost"
              size="sm"
              type="button"
              onClick={onRemove}
              className="p-1 h-6 w-6 text-red-500 hover:text-red-700 cursor-pointer"
            >
              <Trash2 size={14} />
            </Button>
          )}
        </div>

        {item.type === "folder" && isExpanded && (
          <div className="mt-2">
            {!showAddControls ? (
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => setShowAddControls(true)}
                className="mb-2 cursor-pointer hover:text-white/80"
              >
                <Plus size={14} className="mr-1" /> Add Item
              </Button>
            ) : (
              <div className="flex items-center gap-2 mb-2">
                <Input
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Enter item name"
                  className="flex-1 cursor-pointer"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newItemName.trim()) {
                      handleAddItem("file");
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={() => handleAddItem("file")}
                  size="sm"
                  disabled={!newItemName.trim()}
                  className="cursor-pointer"
                >
                  <File size={14} className="mr-1" /> File
                </Button>
                <Button
                  type="button"
                  onClick={() => handleAddItem("folder")}
                  size="sm"
                  disabled={!newItemName.trim()}
                  className="cursor-pointer"
                >
                  <Folder size={14} className="mr-1" /> Folder
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="cursor-pointer"
                  onClick={() => {
                    setShowAddControls(false);
                    setNewItemName("");
                  }}
                >
                  Cancel
                </Button>
              </div>
            )}

            {item.children?.map((child, index) => (
              <ProjectStructureItem
                key={`${child.name}-${index}`}
                item={child}
                path={[...path, "children", index]}
                onUpdate={onUpdate}
                onRemove={() => handleRemoveItem(index)}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const updateProjectStructure = useCallback(
    (path: string[], value: ProjectStructureItem[]): void => {
      setNewProject((prev) => {
        const updatedStructure = JSON.parse(
          JSON.stringify(prev.projectStructure)
        );
        let current = updatedStructure;

        for (let i = 0; i < path.length - 1; i++) {
          current = current[path[i]];
        }
        current[path[path.length - 1]] = value;

        return { ...prev, projectStructure: updatedStructure };
      });
    },
    []
  );

  const parseLanguages = (languages: string): string[] => {
    return languages
      .split(",")
      .map((lang) => lang.trim())
      .filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Project Contribution Panel
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Add and manage your project portfolio
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              {success}
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Details */}
          <Card className="shadow-sm">
            <CardHeader className="">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Save className="w-5 h-5" />
                Project Details
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  name="title"
                  value={newProject.title}
                  onChange={handleInputChange}
                  placeholder="Project Title"
                  required
                  className="font-medium py-6 !bg-gray-300/10"
                />
                <Input
                  name="languages"
                  value={newProject.languages}
                  onChange={handleInputChange}
                  placeholder="Languages (comma-separated)"
                  required
                  className=" py-6 !bg-gray-300/10"
                />
              </div>

              <Textarea
                name="desc"
                value={newProject.desc}
                onChange={handleInputChange}
                placeholder="Short Description"
                required
                className="resize-none py-6 !bg-gray-300/10"
                rows={3}
                maxLength={300}
              />

              <Input
                name="link"
                value={newProject.link}
                onChange={handleInputChange}
                placeholder="Project Link (GitHub, Live Demo, etc.)"
                type="url"
                className="py-6 !bg-gray-300/10"
                required
              />

              <Textarea
                name="brief"
                value={newProject.brief}
                onChange={handleInputChange}
                placeholder="Detailed Project Brief - Describe the project goals, features, and technical implementation"
                required
                className="min-h-[150px] resize-none py-6 !bg-gray-300/10"
              />

              {/* Language Preview */}
              {newProject.languages && (
                <div className="flex flex-wrap gap-2">
                  {parseLanguages(newProject.languages).map((lang, index) => (
                    <Badge key={index} variant="secondary">
                      {lang}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Project Structure */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Folder className="w-5 h-5" />
                Project Structure
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Define your project&apos;s folder and file structure
              </p>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
                <ProjectStructureItem
                  item={newProject.projectStructure}
                  onUpdate={updateProjectStructure}
                  isRoot={true}
                />
              </div>
            </CardContent>
          </Card>

          {/* Files */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <File className="w-5 h-5" />
                Project Files
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Add important files with their content
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {newProject.files.map((file, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Input
                      value={file.name}
                      onChange={(e) =>
                        handleFileChange(index, "name", e.target.value)
                      }
                      placeholder="File name (e.g., index.js, README.md)"
                      className="flex-1 font-mono text-sm"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleFileRemove(index)}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                  <Textarea
                    value={file.content}
                    onChange={(e) =>
                      handleFileChange(index, "content", e.target.value)
                    }
                    placeholder="File content..."
                    className="min-h-[200px] font-mono text-sm resize-none"
                  />
                </div>
              ))}

              <Button
                type="button"
                onClick={handleFileAdd}
                variant="outline"
                className="w-full cursor-pointer hover:text-white/80"
              >
                <Plus size={16} className="mr-2" />
                Add File
              </Button>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 md:flex-none cursor-pointer"
            >
              {loading ? "Adding Project..." : "Add Project"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={loading}
              className="cursor-pointer hover:text-white/80"
            >
              Reset Form
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
