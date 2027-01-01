'use client';

import { useThemeToggle } from '../showcase/useThemeToggle';
import Moon from '../svgs/Moon';
import Sun from '../svgs/Sun';
import { Button } from '../ui/button';

export function ThemeToggleButton() {
  const { isDark, toggleTheme } = useThemeToggle();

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
