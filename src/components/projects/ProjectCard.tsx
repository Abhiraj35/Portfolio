import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { type Project } from '@/types/project';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import styles from './ProjectRow.module.css';
import Github from '../svgs/Github';
import ProjectVideo from './ProjectVideo';
import Website from '../svgs/Website';

interface ProjectCardProps {
  project: Project;
  row?: boolean;
  /** Set for cards in the initial viewport so the LCP image is not lazy-loaded. */
  priority?: boolean;
}

export function ProjectCard({
  project,
  priority = false,
  row = false,
}: ProjectCardProps) {
  // Link target: if case study exists, link to it; otherwise directly link to live demo
  const primaryHref = project.details
    ? project.projectDetailsPageSlug
    : project.live || project.link;
  const isExternal = !project.details;
  const ProjectLink = isExternal ? 'a' : Link;

  return (
    <article
      className={
        row
          ? styles.row
          : 'group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-card text-card-foreground shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.1)] dark:border-white/8 dark:bg-neutral-900/50 dark:shadow-[0_2px_10px_-4px_rgba(0,0,0,0.4)] dark:hover:border-white/20 dark:hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.6)]'
      }
    >
      {/* Media / Preview Header */}
      <div
        className={
          row
            ? styles.media
            : 'relative aspect-16/10 w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-black/6 dark:border-white/8'
        }
      >
        <Image
          className={
            row
              ? styles.image
              : 'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.03]'
          }
          src={project.image}
          alt={project.title}
          width={1280}
          height={800}
          sizes={
            row
              ? '(min-width: 704px) 300px, calc(100vw - 4rem)'
              : '(min-width: 768px) 24rem, calc(100vw - 3rem)'
          }
          quality={75}
          priority={priority}
          fetchPriority={priority ? 'high' : 'auto'}
        />

        {row && !project.video && (
          <ProjectLink
            href={primaryHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={project.title}
            tabIndex={-1}
            className="absolute inset-0"
          />
        )}

        {/* Crisp inner border ring */}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10" />

        {/* Video Preview Overlay (only on hover if project has a video) */}
        {project.video && (
          <ProjectVideo title={project.title} src={project.video} row={row} />
        )}
      </div>

      {/* Content Area */}
      <div
        className={
          row
            ? styles.content
            : 'flex flex-1 flex-col justify-between p-5 gap-3.5'
        }
      >
        <div className="space-y-3">
          {/* Project Header - Title on left, Action Icons on right */}
          <div
            className={
              row ? styles.heading : 'flex items-start justify-between gap-3'
            }
          >
            <ProjectLink
              href={primaryHref}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="group/title inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover/card:text-primary">
                {project.title}
              </h3>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/70 transition-all duration-300 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-primary" />
            </ProjectLink>

            <div className="flex items-center gap-1 shrink-0 pt-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={project.live || project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                    aria-label={`Visit ${project.title}`}
                  >
                    <Website className="size-4" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View Website</p>
                </TooltipContent>
              </Tooltip>

              {project.github && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800"
                      aria-label={`View GitHub source code for ${project.title}`}
                    >
                      <Github className="size-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>View Source</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>

          {/* Description */}
          <p
            className={
              row
                ? styles.description
                : 'text-xs sm:text-[13px] leading-relaxed text-muted-foreground line-clamp-2'
            }
          >
            {project.description}
          </p>

          {/* Technology Badges */}
          <div
            className={
              row
                ? styles.technologies
                : 'flex flex-wrap items-center gap-1.5 pt-0.5'
            }
          >
            {project.technologies.map((technology, index) => (
              <span
                key={index}
                data-technology={row ? technology.name : undefined}
                className="inline-flex items-center gap-1.5 rounded-md border border-black/6 bg-neutral-100/80 px-2 py-1 text-[11px] font-medium text-neutral-700 transition-colors hover:bg-neutral-200/70 hover:text-neutral-900 dark:border-white/8 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
              >
                <span className="flex size-3.5 shrink-0 items-center justify-center">
                  {technology.icon}
                </span>
                <span className="leading-none">{technology.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Optional Case Study Link (only shown if case study details exist) */}
        {project.details && (
          <div className="mt-auto pt-3 border-t border-black/6 dark:border-white/8">
            <Link
              href={project.projectDetailsPageSlug}
              className="group/details inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>View Case Study</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/details:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
