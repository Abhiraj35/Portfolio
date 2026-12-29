import { leetCodeConfig } from '@/config/LeetCode';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import styles from './Achievements.module.css';

const highlights = [
  {
    title: 'BexTool',
    logo: 'bextool.webp',
    href: 'https://www.npmjs.com/package/bextool',
    detail: '500+ downloads in 24h',
    description:
      'Published an open-source CLI on npm with 10+ project templates.',
  },
  {
    title: 'Smart India Hackathon',
    logo: 'sih.png',
    detail: '2025',
    description: 'Selected as one of the top teams nationwide.',
  },
  {
    title: 'HIT-A-THON',
    logo: 'haldia.webp',
    detail: '2nd place',
    description:
      'Competed in Haldia Institute of Technology’s intercollegiate hackathon.',
  },
  {
    title: 'JobSync',
    logo: 'google.svg',
    detail: 'Oct 2024',
    description:
      'Replaced password login with Google OAuth 2.0 and improved session handling.',
  },
  {
    title: 'Hacktoberfest',
    logo: 'hacktoberfest.svg',
    detail: '2024',
    description:
      'Contributed code to open-source projects during the annual event.',
  },
  {
    title: 'LeetCode',
    logo: 'leetcode.png',
    href: leetCodeConfig.url,
    detail: '250+ solved',
    description: 'Focused on arrays, trees, and dynamic programming.',
  },
];

export default function Achievements() {
  return (
    <Container className="mt-20">
      <SectionHeading
        subHeading="Highlights"
        heading="Open Source & Achievements"
      />
      <ul className={styles.list}>
        {highlights.map(({ title, logo, href, detail, description }) => (
          <li key={title} className={styles.row}>
            <span aria-hidden="true" className={styles.icon} data-logo={logo}>
              <Image
                src={`/highlights/${logo}`}
                alt=""
                width={36}
                height={36}
                unoptimized
              />
            </span>
            <h3>
              {href ? (
                <a href={href}>
                  {title}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              ) : (
                title
              )}
            </h3>
            <span className={styles.detail}>{detail}</span>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
