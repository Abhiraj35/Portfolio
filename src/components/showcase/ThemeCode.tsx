import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { codeToTokens } from 'shiki';

import CodeDialog, { type Lines } from './CodeDialog';

// Assemble only the public example at build time, using the live hook and icons.
function componentSource() {
  const dir = join(process.cwd(), 'src/components');
  const hook = readFileSync(join(dir, 'showcase/useThemeToggle.ts'), 'utf8');
  const icons = ['Sun', 'Moon'].map((name) =>
    readFileSync(join(dir, 'svgs', name + '.tsx'), 'utf8')
      .replace("import React from 'react';", '')
      .replace('export default function', 'function')
      .trim(),
  );
  const styles = ['toggle.css', 'reveal.css']
    .map((file) => readFileSync(join(dir, 'showcase', file), 'utf8'))
    .join('\n');
  return [
    hook.trimEnd(),
    `export function ThemeToggleButton() {
  const { isDark, toggleTheme } = useThemeToggle();
  return (
    <>
      <style>{toggleStyles}</style>
      <button
        type="button"
        aria-label="Toggle theme"
        className="theme-toggle"
        onClick={toggleTheme}
      >
        {isDark ? <Moon /> : <Sun />}
      </button>
    </>
  );
}`,
    `const toggleStyles = \`\n${styles}\`;`,
    ...icons,
  ].join('\n\n');
}

const setup = `import { ThemeProvider } from 'next-themes';
import { ThemeToggleButton } from './ThemeToggle';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <ThemeToggleButton />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}`;

// Keep the syntax highlighter on the server. Only send the text and colors.
async function highlight(code: string): Promise<Lines> {
  const { tokens } = await codeToTokens(code, {
    lang: 'tsx',
    themes: { light: 'github-light', dark: 'github-dark' },
  });
  return tokens.map((line) =>
    line.map((token) => [
      token.content,
      token.htmlStyle?.color,
      token.htmlStyle?.['--shiki-dark'],
    ]),
  );
}

export async function ThemeCode() {
  const [source, layout] = await Promise.all([
    highlight(componentSource()),
    highlight(setup),
  ]);
  return <CodeDialog source={source} layout={layout} />;
}
