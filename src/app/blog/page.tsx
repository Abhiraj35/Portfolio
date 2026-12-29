import Container from '@/components/common/Container';
import { BlogList } from '@/components/blog/BlogList';
import { ArrowRight, CalendarDays } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { getPublishedBlogPosts } from '@/lib/blog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...getMetadata('/blog'),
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

export default function BlogPage() {
  const posts = getPublishedBlogPosts();

  return (
    <Container className="py-12 sm:py-16">
      <div className={styles.page}>
        <header>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Blog
          </h1>
          <p className="text-secondary mt-3 text-base leading-relaxed text-pretty sm:text-lg">
            Thoughts, deep dives, and tutorials on engineering and web
            development.
          </p>
        </header>
        <h2 className="mt-10 pb-4 text-2xl font-bold sm:mt-12">Latest Posts</h2>
        {posts.length === 0 && <BlogList posts={posts} />}
        {posts.map(({ slug, frontmatter }, index) => {
          const { title, description, image, tags, date } = frontmatter;
          return (
            <article key={slug} className={styles.post}>
              <Link
                href={`/blog/${slug}`}
                className={styles.cover}
                aria-hidden="true"
                tabIndex={-1}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  priority={index === 0}
                  sizes="(min-width: 704px) 264px, calc(100vw - 4rem)"
                />
              </Link>
              <div className={styles.copy}>
                <h3>
                  <Link href={`/blog/${slug}`}>{title}</Link>
                </h3>
                <p className="text-secondary mt-3 text-sm leading-relaxed text-pretty">
                  {description}
                </p>
              </div>
              <div className={styles.tags}>
                {tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                {tags.length > 3 && (
                  <details>
                    <summary>+{tags.length - 3} more</summary>
                    {tags.slice(3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </details>
                )}
              </div>
              <div className={styles.meta}>
                <time className="text-secondary" dateTime={date}>
                  <CalendarDays size={14} aria-hidden="true" />
                  {new Date(date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC',
                  })}
                </time>
                <Link href={`/blog/${slug}`} aria-label={`Read more: ${title}`}>
                  Read More<span className="sr-only">: {title}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}
