import { footerConfig } from '@/config/Footer';
import { socialLinks } from '@/config/Hero';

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
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  href.startsWith('mailto:') ? undefined : 'noopener noreferrer'
                }
                aria-label={name}
                title={name}
                className={styles.social}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
