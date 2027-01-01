import ContactEmail from '@/components/contact/ContactEmail';
import SectionHeading from '@/components/common/SectionHeading';
import { Button } from '@/components/ui/button';
import Container from '@/components/common/Container';
import Achievements from '@/components/landing/Achievements';
import Components from '@/components/landing/Components';
import Hero from '@/components/landing/Hero';
import Work from '@/components/landing/Projects';
import Skills from '@/components/landing/Skills';
import Education from '@/components/landing/Education';
import LeetCode from '@/components/landing/LeetCode';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { contactConfig } from '@/config/Contact';

export default function page() {
  return (
    <Container className="min-h-screen pb-16 max-sm:px-2">
      <Hero />
      <Work />
      <Components />
      <Achievements />
      <Skills />
      <Education />
      <LeetCode />
      <Container className="mt-20">
        <SectionHeading
          subHeading={contactConfig.title}
          heading="Get in touch"
        />
        <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
          <ContactEmail />
          <Button
            asChild
            variant="outline"
            className="h-11 gap-3 has-[>svg]:px-5"
          >
            <Link href="/contact">
              Write a message
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </Container>
  );
}
