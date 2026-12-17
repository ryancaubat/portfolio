"use client";

import { useMemo, useState } from "react";
import FilterButton from "@/components/FilterButton";
import ProjectCard from "@/components/ProjectCard";

// Written out in full so Tailwind can find them. Cards slam in one after another.
const cardDelays = ["[animation-delay:0ms]", "[animation-delay:100ms]", "[animation-delay:200ms]"];

export default function ProjectList({ projects }) {
  const [category, setCategory] = useState("All");

  // Build the filter buttons from the categories found in the data.
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [projects]
  );

  // Only recalculate the visible projects when the filter or the data changes.
  const visibleProjects = useMemo(
    () => (category === "All" ? projects : projects.filter((project) => project.category === category)),
    [projects, category]
  );

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects by category">
        {categories.map((item) => (
          <FilterButton key={item} label={item} active={category === item} onClick={() => setCategory(item)} />
        ))}
      </div>

      {/* The key changes with the filter, so the cards animate in again */}
      <ul key={category} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            className={`animate-punch ${cardDelays[index % cardDelays.length]}`}
          />
        ))}
      </ul>
    </>
  );
}
