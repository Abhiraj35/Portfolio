'use client';

import { Check, CodeXml, Copy, Download, FileCode2 } from 'lucide-react';
import { type CSSProperties, useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import styles from './CodeDialog.module.css';

export type Lines = [text: string, light?: string, dark?: string][][];

function textOf(lines: Lines) {
  return lines.map((line) => line.map(([text]) => text).join('')).join('\n');
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState('Copy');
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied');
    } catch {
      setStatus('Select manually');
    }
    setTimeout(() => setStatus('Copy'), 2200);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      {status === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{status}</span>
    </button>
  );
}

function Listing({ lines }: { lines: Lines }) {
  return (
    <pre className={styles.listing}>
      <code>
        {lines.map((line, i) => (
          <span className={styles.line} key={i}>
            {line.map(([text, light, dark], j) => (
              <span
                key={j}
                style={{ '--light': light, '--dark': dark } as CSSProperties}
              >
                {text}
              </span>
            ))}
            {i < lines.length - 1 && '\n'}
          </span>
        ))}
      </code>
    </pre>
  );
}

const install = 'npm install next-themes';

function Installation({ layout }: { layout: Lines }) {
  return (
    <ol className={styles.steps}>
      <li>
        <h3>Install the dependency</h3>
        <div className="flex items-center justify-between rounded-lg border bg-muted/40 py-1 pl-3 pr-1">
          <code className="text-xs">{install}</code>
          <CopyButton label="install command" value={install} />
        </div>
      </li>
      <li>
        <h3>Add the component and sound</h3>
        <p>
          Copy the Code tab into <code>ThemeToggle.tsx</code> beside your
          layout. Save the sound in <code>public/sounds/</code>.
        </p>
        <a
          href="/sounds/click.wav"
          download="click.wav"
          className="mt-2 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted"
        >
          <Download size={15} /> Download click.wav
        </a>
      </li>
      <li>
        <h3>Use the toggle</h3>
        <p>
          Render the button inside your theme provider. Use the{' '}
          <code>.dark</code> class on the HTML element for dark styles.
        </p>
        <div className="mt-3 overflow-hidden rounded-lg border">
          <div className="flex items-center justify-between border-b py-1 pl-4 pr-2 text-sm">
            layout.tsx <CopyButton label="layout.tsx" value={textOf(layout)} />
          </div>
          <Listing lines={layout} />
        </div>
      </li>
    </ol>
  );
}

const tabs = ['Code', 'Installation'] as const;

export default function CodeDialog({
  source,
  layout,
}: {
  source: Lines;
  layout: Lines;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Code');
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setTab('Code');
      }}
    >
      <DialogTrigger className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-muted">
        <CodeXml size={16} /> View code
      </DialogTrigger>
      <DialogContent className="grid h-[min(86dvh,720px)] max-w-[calc(100%-1rem)] grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-3xl [&_[data-slot=dialog-close]]:p-1">
        <DialogTitle className="px-5 pt-5 pb-3">Theme toggle</DialogTitle>
        <DialogDescription className="sr-only">
          Next.js component source and installation instructions
        </DialogDescription>
        <div className="flex items-center justify-between border-b px-4 sm:px-5">
          <div role="tablist" aria-label="Theme toggle" className="flex gap-5">
            {tabs.map((name) => (
              <button
                key={name}
                role="tab"
                id={`tab-${name}`}
                aria-selected={tab === name}
                aria-controls="toggle-panel"
                tabIndex={tab === name ? 0 : -1}
                className="-mb-px cursor-pointer border-b-2 border-transparent py-3 text-sm font-medium text-muted-foreground aria-selected:border-foreground aria-selected:text-foreground"
                onClick={() => setTab(name)}
                onKeyDown={(event) => {
                  if (
                    !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(
                      event.key,
                    )
                  )
                    return;
                  event.preventDefault();
                  const next =
                    event.key === 'Home'
                      ? 'Code'
                      : event.key === 'End'
                        ? 'Installation'
                        : tabs.find((t) => t !== name)!;
                  setTab(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }}
              >
                {name}
              </button>
            ))}
          </div>
          {tab === 'Code' && (
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:inline-flex">
                <FileCode2 size={14} /> ThemeToggle.tsx
              </span>
              <CopyButton label="ThemeToggle.tsx" value={textOf(source)} />
            </div>
          )}
        </div>
        <div
          key={tab}
          id="toggle-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          data-lenis-prevent
          className="min-h-0 overflow-auto overscroll-contain [scrollbar-width:thin]"
        >
          {tab === 'Code' ? (
            <Listing lines={source} />
          ) : (
            <Installation layout={layout} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
