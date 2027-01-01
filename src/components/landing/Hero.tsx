import { heroConfig, socialLinks } from '@/config/Hero';
import { Mail, MapPin } from 'lucide-react';
import styles from './Hero.module.css';
import CloudBanner from './CloudBanner';
import Link from 'next/link';
import React from 'react';

import Container from '../common/Container';
import { Mascot } from '../common/Mascot';
import ShiftCNLink from '../common/ShiftCNLink';
import CV from '../svgs/CV';
import { Button } from '../ui/button';
import TechText from '../ui/tech-text/TechText';
import { TooltipLink } from '../ui/tooltip';

const buttonIcons = {
  CV: CV,
};

export default function Hero() {
  const { name, title, description, location, email, buttons } = heroConfig;

  return (
    <Container>
      <CloudBanner />
      <section aria-labelledby="hero-name" className={styles.hero}>
        <div className={styles.header}>
          <div className={styles.identity}>
            <h1 id="hero-name" className={styles.name}>
              <TechText
                text={name.toUpperCase()}
                fontWeight={760}
                fontSize={150}
                letterSpacing={-0.04}
                align="left"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                strokeWidth={1.5}
                specks={15}
                intro="type"
                introDuration={1.35}
                clickKick
                draggable
                guides={false}
                sweep={false}
              />
            </h1>
            <p className="text-lg font-medium tracking-tight text-secondary sm:text-2xl">
              {title}
            </p>
          </div>
          <div className={styles.portrait}>
            <Mascot
              directions="/assets/mascots/abhiraj-directions.webp"
              size={256}
              label="Abhiraj Kumar mascot"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
          <dl className={styles.details}>
            <div>
              <dt className="sr-only">LOCATION</dt>
              <dd>
                <MapPin aria-hidden="true" />
                {location}
              </dd>
            </div>
            <div>
              <dt className="sr-only">EMAIL</dt>
              <dd>
                <Mail aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="hover:underline underline-offset-4"
                >
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 space-y-3 text-base leading-7 text-neutral-600 sm:mt-7 sm:text-[17px] sm:leading-[1.8] dark:text-neutral-300">
          <p className="text-pretty">
            {description.intro} My projects include{' '}
            <Link
              className="font-medium text-foreground underline underline-offset-4"
              href="/projects/bextool"
            >
              bextool
            </Link>
            , an open-source CLI with 500+ npm downloads on day one, and{' '}
            <Link
              className="font-medium text-foreground underline underline-offset-4"
              href="/projects/typewing"
            >
              TypeWing
            </Link>
            , a multiplayer typing platform built with Socket.IO.
          </p>
          <p className="text-pretty">
            I’m currently building <ShiftCNLink />, a registry of React
            components you can install with the shadcn CLI.
          </p>
          <p className="flex items-baseline gap-2.5 font-medium text-foreground text-pretty">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 self-start mt-[0.65em] rounded-full bg-emerald-600 dark:bg-emerald-400"
            />
            {description.availability}
          </p>
        </div>

        <div
          className={`${styles.actions} mt-7 flex flex-wrap items-center gap-x-3 gap-y-4 sm:gap-x-5`}
        >
          {buttons.map((button) => {
            const Icon = buttonIcons[button.icon as keyof typeof buttonIcons];
            return (
              <Button
                key={button.href}
                variant={button.variant as 'outline' | 'default'}
                className="inset-shadow-indigo-500"
                asChild
              >
                <a
                  href={button.href}
                  target={button.href.startsWith('/') ? undefined : '_blank'}
                  rel={
                    button.href.startsWith('/')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                >
                  {Icon && <Icon />}
                  {button.text}
                </a>
              </Button>
            );
          })}
          <div className="flex items-center border-l pl-2 sm:gap-1 sm:pl-4">
            {socialLinks.map((link) => (
              <TooltipLink
                key={link.name}
                tooltip={link.name}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  link.href.startsWith('mailto:')
                    ? undefined
                    : 'noopener noreferrer'
                }
                aria-label={link.name}
                className="inline-flex size-10 items-center justify-center rounded-xl text-secondary hover:bg-muted hover:text-foreground motion-safe:transition motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span aria-hidden="true" className="block size-5">
                  {link.icon}
                </span>
              </TooltipLink>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}
