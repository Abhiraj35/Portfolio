'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const isDark = mounted && resolvedTheme === 'dark';

  useEffect(() => setMounted(true), []);

  function toggleTheme() {
    const audio = new Audio('/sounds/click.wav');
    audio.volume = 0.4;
    void audio.play().catch(() => {});

    const applyTheme = () =>
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }

    if (!document.startViewTransition) {
      // Without browser snapshots, reveal the page over its previous background.
      const backgroundColor = getComputedStyle(document.body).backgroundColor;
      const origin = `100% ${window.scrollY}px`;
      const radius = Math.hypot(window.innerWidth, window.innerHeight);
      flushSync(applyTheme);
      document.documentElement.animate(
        [{ backgroundColor }, { backgroundColor }],
        1000,
      );
      document.body.animate(
        [
          { clipPath: `circle(0px at ${origin})`, filter: 'blur(8px)' },
          { clipPath: `circle(${radius}px at ${origin})`, filter: 'blur(0)' },
        ],
        { duration: 1000, easing: 'ease' },
      );
      return;
    }

    // Commit the new theme before the browser captures the second frame.
    document.startViewTransition(() => flushSync(applyTheme));
  }

  return { isDark, toggleTheme };
}
