import { type Project } from '@/types/project';
import React from 'react';

import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
  projects: Project[];
  className?: string;
  layout?: 'grid' | 'rows';
  /** Prioritize the first row of images when the list is above the fold. */
  prioritizeFirstRow?: boolean;
}

export function ProjectList({
  projects,
  className,
  layout = 'grid',
  prioritizeFirstRow = false,
}: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No projects found.</p>
      </div>
    );
  }

  return (
    <div
      className={`${layout === 'rows' ? '@container' : 'grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2'} ${className ?? ''}`}
    >
      {projects.map((project: Project, index: number) => (
        <ProjectCard
          key={project.title}
          project={project}
          row={layout === 'rows'}
          priority={prioritizeFirstRow && index === 0}
        />
      ))}
    </div>
  );
}
