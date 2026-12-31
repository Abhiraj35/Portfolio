'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function CloudBanner() {
  const banner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = banner.current!;
    let visible = false;
    const sync = () => {
      element.toggleAttribute('data-drifting', visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div ref={banner} className={styles.sky} aria-hidden="true">
      <Image src="/assets/cloudbank.avif" alt="" fill unoptimized preload />
    </div>
  );
}
