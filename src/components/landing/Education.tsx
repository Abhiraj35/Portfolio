import { educationData } from '@/config/Education';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const { institution, degree, graduationYear, cgpa } = educationData;

  return (
    <Container className="mt-20">
      <SectionHeading heading="Education" />

      <div className="mt-6 sm:mt-8 flex items-start gap-3 rounded-lg border border-dashed border-black/20 p-4 sm:gap-4 sm:p-6 dark:border-white/10">
        <GraduationCap aria-hidden="true" className="size-9 shrink-0 text-secondary" />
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
