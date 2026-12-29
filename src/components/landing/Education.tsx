import { educationData } from '@/config/Education';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Avatar, AvatarFallback } from '../ui/avatar';

export default function Education() {
  const { institution, degree, graduationYear, cgpa } = educationData;

  return (
    <Container className="mt-20">
      <SectionHeading subHeading="Abhiraj's" heading="Education" />

      <div className="mt-6 sm:mt-8 flex items-start gap-3 rounded-lg border border-dashed border-black/20 p-4 sm:gap-4 sm:p-6 dark:border-white/10">
        <Avatar
          aria-hidden="true"
          className="size-10 shrink-0 border border-border/80 sm:size-11"
        >
          <AvatarFallback className="text-xs font-medium">
            {institution[0]}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-sm font-semibold sm:text-base">{institution}</h3>
          <p className="text-secondary mt-0.5 text-sm">{degree}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm tabular-nums">
            <span>
              Expected graduation{' '}
              <time dateTime={graduationYear}>{graduationYear}</time>
            </span>
            <span>CGPA {cgpa}</span>
          </div>
        </div>
      </div>
    </Container>
  );
}
