import Container from '@/components/common/Container';
import ContactForm from '@/components/contact/ContactForm';
import ContactEmail from '@/components/contact/ContactEmail';
import { contactConfig } from '@/config/Contact';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  ...getMetadata('/contact'),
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

export default function ContactPage() {
  return (
    <Container className="py-16">
      <div className="mx-4">
        <p className="text-secondary text-sm">{contactConfig.title}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get in touch
        </h1>
        <div className="mt-5">
          <ContactEmail />
        </div>
        <ContactForm />
      </div>
    </Container>
  );
}
