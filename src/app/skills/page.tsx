import Container from '@/components/common/Container';
import { skillComponents, skillsPageConfig } from '@/config/Skills';
import {
  LayoutTemplate,
  Server,
  Database,
  Terminal,
  PenTool,
  Layers,
} from 'lucide-react';
import { generateMetadata as getMetadata } from '@/config/Meta';
import type { Metadata } from 'next';

import styles from './page.module.css';

export const metadata: Metadata = {
  ...getMetadata('/skills'),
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

const categoryIcons: Record<string, typeof Layers> = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  tools: Terminal,
  design: PenTool,
};

export default function SkillsPage() {
  const { title, description, categories } = skillsPageConfig;
  const skillCount = categories.reduce(
    (total, category) => total + category.skills.length,
    0,
  );

  return (
    <Container className="py-12 sm:py-16">
      <div className={styles.page}>
        <header>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="text-secondary mt-3 text-base leading-relaxed text-pretty sm:text-lg">
            {description}
          </p>
        </header>

        <div className={styles.heading}>
          <h2 className="text-2xl font-bold">Tech Stack</h2>
          <span className="text-secondary font-mono text-xs tabular-nums">
            ({skillCount} {skillCount === 1 ? 'skill' : 'skills'})
          </span>
        </div>

        {categories.map((category) => {
          const Icon = categoryIcons[category.id] ?? Layers;
          return (
            <section
              key={category.id}
              aria-labelledby={category.id}
              className={styles.category}
            >
              <div className={styles.summary}>
                <span
                  aria-hidden="true"
                  className={styles.icon}
                  data-category={category.id}
                >
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <h3 id={category.id}>{category.title}</h3>
                <p className="text-secondary">{category.description}</p>
              </div>
              <ul className={styles.skills}>
                {category.skills.map(({ name, component, href }) => {
                  const Logo = skillComponents[component];
                  return (
                    <li key={component}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        <span aria-hidden="true" data-logo={component}>
                          <Logo />
                        </span>
                        {name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Container>
  );
}
