'use client';

import dynamic from 'next/dynamic';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import styles from './page.module.css';

const Pdf = dynamic(() => import('./Pdf'), {
  ssr: false,
  loading: () => <p role="status">Loading PDF…</p>,
});

export default function Viewer({ children }: { children: React.ReactNode }) {
  const [zoom, setZoom] = useState(100);
  return (
    <>
      <div className={styles.bar}>
        <div role="group" aria-label="PDF zoom" className={styles.controls}>
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 75}
            onClick={() => setZoom(zoom - 25)}
          >
            <Minus size={16} />
          </button>
          <button
            type="button"
            aria-label="Fit to width"
            title="Fit to width"
            onClick={() => setZoom(100)}
          >
            {zoom}%
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 250}
            onClick={() => setZoom(zoom + 25)}
          >
            <Plus size={16} />
          </button>
        </div>
        {children}
      </div>
      <Pdf zoom={zoom} />
    </>
  );
}
