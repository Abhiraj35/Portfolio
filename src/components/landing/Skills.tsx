import { SkillCategorySection } from '@/components/skills/SkillCategorySection';
import { Separator } from '@/components/ui/separator';
import { skillsLandingConfig, skillsPageConfig } from '@/config/Skills';
import Link from 'next/link';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Button } from '../ui/button';

export default function Skills() {
  const { subHeading, heading } = skillsLandingConfig;
  const categories = skillsPageConfig.categories
    .filter(({ id }) => ['frontend', 'backend', 'database'].includes(id))
    .map((category) => ({
      ...category,
      skills: category.skills.filter(({ name }) =>
        !['HTML', 'CSS', 'Motion', 'shadcn/ui', 'Drizzle'].includes(name)
      ),
    }));

  return (
    <Container className="mt-20">
      <SectionHeading subHeading={subHeading} heading={heading} />

      <div className="mt-6 sm:mt-8 space-y-6 sm:space-y-8 rounded-lg border border-dashed border-black/20 px-4 py-6 sm:p-8 dark:border-white/10">
        {categories.map((category, index) => (
          <div key={category.id} className="space-y-6 sm:space-y-8">
            <SkillCategorySection category={category} compact />
            {index < categories.length - 1 && <Separator />}
          </div>
        ))}
      </div>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <Button variant="outline" asChild>
          <Link href="/skills" className="cursor-pointer">
            View all skills
          </Link>
        </Button>
      </div>
    </Container>
  );
}
