import { Button } from '@/components/ui/button';
import type { ProjectCaseStudyFrontmatter } from '@/types/project';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { NewTabLink } from '../common/NewTabLink';
import Github from '../svgs/Github';
import Website from '../svgs/Website';

interface ProjectContentProps {
  frontmatter: ProjectCaseStudyFrontmatter;
  content: string;
}

export function ProjectContent({ frontmatter, content }: ProjectContentProps) {
  const { title, description, image, video, technologies, github, live, role } =
    frontmatter;
  return (
    <article>
      <header className="space-y-4">
        <p className="text-secondary text-sm">Case study · {role}</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="text-lg text-secondary text-pretty">{description}</p>
        <p className="text-sm text-secondary">{technologies.join(' · ')}</p>
        <div className="flex flex-wrap gap-3">
          {live && (
            <Button variant="outline" asChild>
              <a href={live} target="_blank" rel="noopener noreferrer">
                <Website className="size-4" /> Visit project
              </a>
            </Button>
          )}
          {github && (
            <Button variant="outline" asChild>
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" /> Source code
              </a>
            </Button>
          )}
        </div>
      </header>
      {video && (
        <video
          className="mt-7 w-full aspect-[8/5] rounded-xl border bg-black"
          controls
          muted
          playsInline
          preload="metadata"
          poster={image}
          aria-label={`${title} product demo, silent`}
          src={video}
        />
      )}
      <div className="prose prose-neutral dark:prose-invert max-w-none mt-8 prose-headings:tracking-tight prose-a:underline-offset-4">
        <MDXRemote source={content} components={{ a: NewTabLink }} />
      </div>
    </article>
  );
}
