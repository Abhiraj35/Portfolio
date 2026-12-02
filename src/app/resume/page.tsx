import Container from '@/components/common/Container';
import { Separator } from '@/components/ui/separator';
import { resumeConfig } from '@/config/Resume';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  ...getMetadata('/resume'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
};

export default function ResumePage() {
  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Resume
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            My resume.
          </p>
        </div>
        <Separator />
        <div className="mx-auto max-w-2xl">
          <iframe
            src={resumeConfig.url}
            title={"Resume (PDF preview)"}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-[85vh] w-full rounded-lg border border-border"
          ></iframe>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Can&apos;t see the preview?{' '}
            <a
              href={resumeConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Open the resume in a new tab
            </a>{' '}
            or{' '}
            <a
              href={resumeConfig.url}
              download="Abhiraj-Kumar-Resume.pdf"
              className="underline underline-offset-4 hover:text-foreground"
            >
              download it
            </a>
            .
          </p>
        </div>
      </div>
    </Container>
  );
}
