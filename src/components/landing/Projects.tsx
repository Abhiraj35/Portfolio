import { projects } from '@/config/Projects';
import Link from 'next/link';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { ProjectList } from '../projects/ProjectList';
import { Button } from '../ui/button';

export default function Projects() {
  return (
    <Container className="mt-20">
      <SectionHeading subHeading="Featured" heading="Projects" />

      <ProjectList
        className="mt-6 sm:mt-8 [&_article_p]:line-clamp-none [&_article_p]:text-sm [&_article_p]:text-neutral-600 dark:[&_article_p]:text-neutral-400 [&_article_h3]:text-balance"
        projects={projects.slice(0, 4)}
      />
      <div className="mt-6 sm:mt-8 flex justify-center">
        <Button variant="outline" asChild>
          <Link href="/projects">Show all projects</Link>
        </Button>
      </div>
    </Container>
  );
}
