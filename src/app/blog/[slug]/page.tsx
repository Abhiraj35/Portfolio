import Container from '@/components/common/Container';
import { BlogContent } from '@/components/blog/BlogContent';
import { BlogList } from '@/components/blog/BlogList';
import { Separator } from '@/components/ui/separator';
import { siteConfig } from '@/config/Meta';
import { getBlogPostBySlug, getBlogPostSlugs, getRelatedPosts } from '@/lib/blog';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getBlogPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Blog post not found',
      robots: { index: false, follow: false },
    };
  }

  const { title, description, image, date, tags } = post.frontmatter;
  const url = `${siteConfig.url}/blog/${slug}`;

  return {
    title: `${title} | Blog`,
    description,
    keywords: tags,
    authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: siteConfig.title,
      publishedTime: date,
      authors: [siteConfig.author.name],
      tags,
      images: [{ url: image, width: 1280, height: 720, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: siteConfig.author.twitter,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post || !post.frontmatter.isPublished) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(slug, 3);
  const { title, description, image, date, tags } = post.frontmatter;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: `${siteConfig.url}${image}`,
    datePublished: date,
    dateModified: date,
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/blog/${slug}`,
    },
    keywords: tags?.join(', '),
    inLanguage: 'en',
  };

  return (
    <Container className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="space-y-12">
        <BlogContent frontmatter={post.frontmatter} content={post.content} />

        {relatedPosts.length > 0 && (
          <section className="space-y-6">
            <Separator />
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">Related posts</h2>
              <p className="text-muted-foreground">
                You might also enjoy these posts.
              </p>
            </div>
            <BlogList posts={relatedPosts} />
          </section>
        )}
      </div>
    </Container>
  );
}
