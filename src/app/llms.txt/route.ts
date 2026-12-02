import { siteConfig } from '@/config/Meta';
import { getPublishedBlogPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export function GET() {
  const base = siteConfig.url;

  const body = `# ${siteConfig.title}

> ${siteConfig.description}

## Pages
- [Home](${base}/): profile, selected projects, skills, education, LeetCode activity and latest writing.
- [Projects](${base}/projects): shipped projects with stack, links and descriptions.
- [Blog](${base}/blog): engineering articles and deep dives.
- [Skills](${base}/skills): technologies, tools and proficiency areas.
- [Resume](${base}/resume): concise CV.
- [Contact](${base}/contact): contact form and email.

## Articles
${getPublishedBlogPosts()
  .map(
    (post) =>
      `- [${post.frontmatter.title}](${base}/blog/${post.slug}): ${post.frontmatter.description}`,
  )
  .join('\n')}

## About
- Name: ${siteConfig.author.name}
- Role: Full Stack Web Developer
- Location: Kolkata, India
- Email: ${siteConfig.author.email}
- GitHub: https://github.com/${siteConfig.author.github}
- LinkedIn: https://www.linkedin.com/in/${siteConfig.author.linkedin}/

This file is a convenience index for agentic browsing; it is not an SEO ranking signal.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
