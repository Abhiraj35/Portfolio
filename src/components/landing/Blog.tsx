import { getPublishedBlogPosts } from '@/lib/blog';
import Link from 'next/link';
import React from 'react';

import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';

export default function Blog() {
  const posts = getPublishedBlogPosts();

  return (
    <Container className="mt-20">
      <SectionHeading subHeading="Featured" heading="Blogs" />
      {posts.length === 0 ? (
        <div className="mt-6 sm:mt-8 text-secondary">No posts found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-6 sm:mt-8">
          {posts.slice(0, 2).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-lg border p-4 sm:p-5"
            >
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-pretty">
                {post.frontmatter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary text-pretty">
                {post.frontmatter.description}
              </p>
            </Link>
          ))}
        </div>
      )}
      <div className="mt-6 sm:mt-8 flex justify-center">
        <Link
          href="/blog"
          className="inline-flex h-9 items-center rounded-md border px-4 text-sm font-medium"
        >
          Show all blogs
        </Link>
      </div>
    </Container>
  );
}
