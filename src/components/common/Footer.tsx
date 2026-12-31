import Companion from '../pet/Companion';
import { footerConfig } from '@/config/Footer';
import { socialLinks } from '@/config/Hero';
import { ArrowUp } from 'lucide-react';

import Container from './Container';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer>
      <Container>
        <div className={styles.footer}>
          <div>
            <p className="text-sm font-semibold">{footerConfig.developer}</p>
            <p className="text-secondary mt-1.5 text-xs">
              &copy; {new Date().getFullYear()}. {footerConfig.copyright}
            </p>
          </div>
          <div className={styles.actions}>
            {socialLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                title={name}
                className={styles.social}
              >
                {icon}
              </a>
            ))}
            <Companion />
            <a href="#top" className={styles.top}>
              Back to top <ArrowUp aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
