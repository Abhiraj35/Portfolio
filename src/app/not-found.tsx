import Container from '@/components/common/Container';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="hero-meta-label">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        This page does not exist
      </h1>
      <p className="mt-3 max-w-md text-secondary">
        The link may be broken or the page may have moved. Try one of these
        instead:
      </p>
      <nav aria-label="Recovery links" className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Projects
        </Link>
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Blog
        </Link>
      </nav>
    </Container>
  );
}
