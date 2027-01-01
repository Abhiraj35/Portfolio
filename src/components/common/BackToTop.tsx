'use client';

import { useLenis } from 'lenis/react';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

import styles from './BackToTop.module.css';

export default function BackToTop() {
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 320);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  function scrollTop() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduced, duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    }
  }

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={scrollTop}
    >
      <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
