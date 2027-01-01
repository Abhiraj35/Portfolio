import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateMetadata } from '@/config/Meta';
import { resumeConfig } from '@/config/Resume';
import Viewer from './Viewer';
import styles from './page.module.css';

export const metadata = generateMetadata('/resume');

export default function ResumePage() {
  return (
    <section className={styles.reader} aria-label="Resume">
      <h1 className="sr-only">Abhiraj Kumar’s resume</h1>
      <Viewer>
        <Button asChild variant="outline" className={styles.download}>
          <a href={resumeConfig.url} download="Abhiraj-Kumar-Resume.pdf">
            <Download aria-hidden="true" /> Download PDF
          </a>
        </Button>
      </Viewer>
      <noscript>
        <a href={resumeConfig.url} target="_blank" rel="noopener noreferrer">
          View original PDF
        </a>
      </noscript>
    </section>
  );
}
