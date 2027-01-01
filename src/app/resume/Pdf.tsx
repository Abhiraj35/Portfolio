'use client';

import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { resumeConfig } from '@/config/Resume';
import { NewTabLink } from '@/components/common/NewTabLink';
import styles from './page.module.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const fallback = (
  <NewTabLink href={resumeConfig.url} className="underline">
    Open original PDF
  </NewTabLink>
);

export default function Pdf({ zoom }: { zoom: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={viewport}
      className={styles.viewport}
      tabIndex={0}
      aria-label="Resume PDF"
      role="region"
    >
      <Document
        file={resumeConfig.url}
        loading={<p role="status">Loading PDF…</p>}
        error={fallback}
        externalLinkTarget="_blank"
        externalLinkRel="noopener noreferrer"
        onLoadSuccess={({ numPages }) => setPages(numPages)}
      >
        {width > 0 &&
          Array.from({ length: pages }, (_, index) => (
            <Page
              key={index}
              pageNumber={index + 1}
              width={Math.floor((width * zoom) / 100)}
              error={fallback}
              loading={null}
            />
          ))}
      </Document>
    </div>
  );
}
