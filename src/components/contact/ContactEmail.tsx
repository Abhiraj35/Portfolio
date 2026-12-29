'use client';

import { heroConfig } from '@/config/Hero';
import { Check, Copy, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ContactEmail() {
  const [feedback, setFeedback] = useState('');
  const { email } = heroConfig;

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied');
    } catch {
      setFeedback('Select the address to copy it');
    }
  }

  return (
    <div className="flex min-w-0 items-center gap-1 text-sm sm:gap-2 sm:text-[15px]">
      <a
        href={`mailto:${email}`}
        className="inline-flex min-h-11 min-w-0 items-center gap-3 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Mail
          aria-hidden="true"
          className="text-secondary size-4 shrink-0 max-[372px]:hidden"
        />
        <span className="select-all [overflow-wrap:anywhere]">{email}</span>
      </a>
      <button
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        className="text-secondary hover:bg-muted hover:text-foreground relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={copyEmail}
      >
        {feedback === 'Copied' ? <Check size={16} /> : <Copy size={15} />}
        <span
          role="status"
          className="bg-foreground text-background absolute right-0 bottom-full mb-1 w-max rounded-md px-2 py-1 text-xs empty:hidden"
        >
          {feedback}
        </span>
      </button>
    </div>
  );
}
