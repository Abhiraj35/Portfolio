'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

import Moon from '../svgs/Moon';
import Sun from '../svgs/Sun';
import { Button } from '../ui/button';

export function ThemeToggleButton() {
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

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-10 cursor-pointer rounded-full border border-border p-0 transition-all duration-300 hover:bg-muted active:scale-95"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  );
}
