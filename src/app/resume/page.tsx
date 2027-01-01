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
      'max-snippet': -1,
    },
  },
};

export default function ResumePage() {
  return (
    <Container className="py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Resume
          </h1>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href={resumeConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Open PDF ↗
            </a>
            <a
              href={resumeConfig.url}
              download="Abhiraj-Kumar-Resume.pdf"
              className="underline underline-offset-4"
            >
              Download PDF
            </a>
          </div>
        </div>
        <Separator />
        <div className="mx-auto max-w-2xl">
          <iframe
            src={resumeConfig.url}
            title={'Resume (PDF preview)'}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-[85vh] w-full rounded-lg border border-border"
          ></iframe>
        </div>
      </div>
    </Container>
  );
}
