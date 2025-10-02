"use client";

import React from "react";

const ProjectBrief = ({ brief }: { brief: string }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Project Brief</h2>
      <div>{brief}</div>
    </div>
  );
};

export default ProjectBrief;
