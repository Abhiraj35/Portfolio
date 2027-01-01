import Footer from '@/components/common/Footer';
import Companion from '@/components/pet/Companion';
import Navbar from '@/components/common/Navbar';
import { ThemeProvider } from '@/components/common/ThemeProviders';
import { generateMetadata as getMetadata, siteConfig } from '@/config/Meta';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import ReactLenis from 'lenis/react';

import './globals.css';

const hankenGrotesk = localFont({
  src: '../fonts/HankenGrotesk-Variable.woff2',
  display: 'swap',
  weight: '100 900',
  variable: '--font-hanken-grotesk',
  fallback: ['system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
  preload: true,
});

// Workaround for Bun's broken localStorage implementation on server
if (
  typeof globalThis !== 'undefined' &&
  typeof globalThis.localStorage !== 'undefined' &&
  typeof globalThis.localStorage.getItem === 'undefined'
) {
  Object.defineProperty(globalThis, 'localStorage', {
    value: {
      getItem: () => null,
      setItem: () => { },
      removeItem: () => { },
      clear: () => { },
      length: 0,
      key: () => null,
    },
    writable: true,
  });
}

export const metadata: Metadata = {
  ...getMetadata('/'),
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.title,
  category: 'technology',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.author.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${siteConfig.ogImage}`,
  jobTitle: 'Full Stack Web Developer',
  email: siteConfig.author.email,
  sameAs: [
    `https://github.com/${siteConfig.author.github}`,
    `https://www.linkedin.com/in/${siteConfig.author.linkedin}/`,
    `https://twitter.com/${siteConfig.author.twitter?.replace('@', '')}`,
  ],
  knowsAbout: siteConfig.keywords,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.title,
  url: siteConfig.url,
  inLanguage: 'en',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={hankenGrotesk.variable}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/mascots/abhiraj-directions.webp"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring"
          >
            Skip to main content
          </a>
          <ReactLenis root>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <Companion />
          </ReactLenis>
        </ThemeProvider>
      </body>
    </html>
  );
}
