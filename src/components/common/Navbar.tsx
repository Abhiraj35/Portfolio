'use client';

import { navbarConfig } from '@/config/Navbar';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { ThemeToggleButton } from './ThemeSwitch';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <nav aria-label="Primary" className={styles.links}>
          {navbarConfig.navItems.map(({ href, label }) => {
            if (href.endsWith('.pdf')) {
              return (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Resume (PDF, opens in a new tab)"
                >
                  {label}
                </a>
              );
            }
            const active = pathname === href || pathname.startsWith(`${href}/`);

            const prefetch = () => {
              if (href !== pathname) router.prefetch(href);
            };

            return (
              <Link
                key={href}
                href={href}
                prefetch={false}
                onMouseEnter={prefetch}
                onFocus={prefetch}
                onTouchStart={prefetch}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggleButton />
      </div>
    </header>
  );
}
