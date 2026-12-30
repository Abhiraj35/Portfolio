import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Github from '../svgs/Github';
import styles from './ProjectRow.module.css';

const playgroundProjects = [
  {
    name: 'LeetSync',
    slug: 'leetsync',
    url: 'https://leetsync-website.vercel.app',
    description:
      'A Chrome extension that saves accepted LeetCode solutions to GitHub with the problem statement and examples.',
  },
  {
    name: 'Jellico',
    slug: 'jellico',
    url: 'https://jellico-web.vercel.app',
    description:
      'A WebGL experiment where you can stretch a jelly character, split it apart, and watch it change shape.',
  },
];

export default function Playground() {
  return (
    <section aria-labelledby="playground" className="pt-10 sm:pt-12">
      <div className="flex items-baseline justify-between gap-4 border-b pb-4">
        <h2 id="playground" className="text-2xl font-bold">
          Playground
        </h2>
        <span className="text-secondary font-mono text-xs tabular-nums">
          ({playgroundProjects.length} projects)
        </span>
      </div>
      <div className="grid gap-10 pt-7 sm:grid-cols-2 sm:gap-6 sm:pt-9">
        {playgroundProjects.map(({ name, slug, url, description }) => (
          <article key={slug}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-label={name}
              className={styles.preview}
            >
              <Image
                src={`/project/${slug}.webp`}
                alt={`${name} website preview`}
                width={1920}
                height={1440}
                className={styles.image}
                sizes="(min-width: 768px) 340px, (min-width: 640px) 45vw, calc(100vw - 4rem)"
              />
            </a>
            <div className={`${styles.heading} mt-3`}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5"
              >
                <h3>{name}</h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
              </a>
              <div>
                <a
                  href={`https://github.com/Abhiraj35/${slug}`}
                  aria-label={`View ${name} on GitHub`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-md"
                >
                  <Github />
                </a>
              </div>
            </div>
            <p className={styles.description}>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
