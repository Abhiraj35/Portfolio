import Container from '@/components/common/Container';
import Playground from '@/components/projects/Playground';
import { ProjectList } from '@/components/projects/ProjectList';
import { projects } from '@/config/Projects';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...getMetadata('/projects'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function ProjectsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-4">
        <header>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Projects
          </h1>
          <p className="text-secondary mt-3 text-base leading-relaxed text-pretty sm:text-lg">
            I’m currently building{' '}
            <a className="underline underline-offset-4" href="https://shiftui.vercel.app/">ShiftCN</a>,
            a registry of React components you can install with the shadcn CLI.
          </p>
        </header>

        <div className="mt-10 flex items-baseline justify-between gap-4 pb-4 sm:mt-12">
          <h2 className="text-2xl font-bold">Selected Projects</h2>
          {projects.length > 0 && (
            <span className="text-secondary shrink-0 font-mono text-xs tabular-nums">
              ({projects.length}{' '}
              {projects.length === 1 ? 'project' : 'projects'})
            </span>
          )}
        </div>

        <ProjectList projects={projects} layout="rows" prioritizeFirstRow />
        <div
          aria-hidden="true"
          className="border-t border-dotted border-border/70"
        />
        <Playground />
      </div>
    </Container>
  );
}
