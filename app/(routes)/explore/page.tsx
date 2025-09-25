"use client";

import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Search, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { getProjects } from "@/actions/project";
import { ProjectData } from "@/@types/project";

interface Project extends Pick<ProjectData, "title" | "tags" | "desc"> {
  id: string;
  createdAt: Date;
}
const emptyProject: Project = {
  id: "",
  title: "",
  tags: [],
  desc: "",
  createdAt: new Date(),
};

function Page() {
  const [baseUrl, setBaseUrl] = useState("");
  const [projects, setProjects] = useState<Project[]>([emptyProject]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  useEffect(() => setBaseUrl(window.location.origin), []);
  useEffect(() => {
    const fetchProjects = async () =>
      getProjects()
        .then((res) => {
          if (res.success) setProjects(res.data || [emptyProject]);
        })
        .catch(() => {
          setProjects([]);
        });
    fetchProjects();
  }, []);

  const languages = [
    "all",
    "Node.js",
    "Python",
    "Go",
    "TypeScript",
    "Javascript",
    "C#",
    "Java",
    "Rust",
    "PHP",
  ];

  const sortedSnippets = projects.filter((snippet) => {
    const matchesSearch =
      snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesLanguage =
      selectedLanguage === "all" ||
      snippet.tags.some(
        (tag) => tag.toLowerCase() === selectedLanguage.toLowerCase()
      );

    return matchesSearch && matchesLanguage;
  });

  return (
    <>
      {/* Main Content */}
      <main className="flex-1 overflow-auto mx-10">
        {/* Header */}
        <header className="p-6 mx-16">
          <div className="flex flex-col space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Explore Code Snippets
              </h1>
              <p className="text-muted-foreground mt-1">
                Discover and search through our curated collection of
                server-side code
              </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-4 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, description, or tags..."
                className="pl-10 bg-input border-border font-mono"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Select
                value={selectedLanguage}
                onValueChange={setSelectedLanguage}
              >
                <SelectTrigger className="w-40 font-mono">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang} className="font-mono">
                      {lang === "all" ? "All Languages" : lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Results count */}
            <div className="text-sm text-muted-foreground font-mono">
              {sortedSnippets.length} snippet
              {sortedSnippets.length !== 1 ? "s" : ""} found
            </div>
          </div>
          {/* </div> */}
        </header>

        {/* Code Snippets Grid */}
        <section className="p-6">
          <div className="grid gap-6 grid-col-1 md:grid-cols-2 lg:grid-cols-3">
            {sortedSnippets.map((snippet, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-200 hover:shadow-lg p-4 flex flex-col justify-between gap-3"
              >
                <CardTitle className="text-xl font-mono leading-tight line-clamp-2">
                  <Link
                    href={baseUrl + "/explore/" + snippet.id}
                    className="w-full block"
                  >
                    {snippet.title}
                  </Link>
                </CardTitle>

                <CardDescription className="text-base leading-relaxed text-pretty h-24">
                  {snippet.desc.substring(0, 200)}
                </CardDescription>

                {/* Tags and Language */}
                <div className="text-xs relative flex items-center gap-2 overflow-hidden w-full">
                  {snippet.tags[0] && (
                    <Badge variant="secondary" className="font-mono text-xs">
                      {snippet.tags[0]}
                    </Badge>
                  )}
                  {snippet.tags.length > 1 &&
                    snippet.tags.slice(1).map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="font-mono text-xs bg-muted/30"
                      >
                        {tag}
                      </Badge>
                    ))}
                  <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-card to-transparent pointer-events-none" />
                </div>
                {/* Author and Date */}
                {/* <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
                  <span className="font-mono">by {snippet.author}</span>
                  <span className="font-mono">{snippet.lastUpdated}</span>
                </div> */}
              </Card>
            ))}
          </div>

          {sortedSnippets.length === 0 && (
            <div className="text-center py-12">
              <Code2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No snippets found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Page;
