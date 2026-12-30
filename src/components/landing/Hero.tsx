import { heroConfig, skillComponents, socialLinks } from '@/config/Hero';
import { parseTemplate } from '@/lib/hero';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import styles from './Hero.module.css';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

import Container from '../common/Container';
import Skill from '../common/Skill';
import CV from '../svgs/CV';
import { Button } from '../ui/button';
import TechText from '../ui/tech-text/TechText';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

const buttonIcons = {
  CV: CV,
};

export default function Hero() {
  const { name, title, avatar, skills, description, location, email, buttons } =
    heroConfig;

  const renderDescription = (paragraph: string) => {
    const parts = parseTemplate(paragraph, skills);

    return parts.map((part) => {
      if (part.type === 'skill' && 'skill' in part && part.skill) {
        const SkillComponent =
          skillComponents[part.skill.component as keyof typeof skillComponents];
        return (
          <Skill key={part.key} name={part.skill.name} href={part.skill.href}>
            <SkillComponent />
          </Skill>
        );
      } else if (part.type === 'bold' && 'text' in part) {
        return (
          <b key={part.key} className="whitespace-pre-wrap text-primary">
            {part.text}
          </b>
        );
      } else if (part.type === 'text' && 'text' in part) {
        return (
          <span key={part.key} className="whitespace-pre-wrap">
            {part.text}
          </span>
        );
      }
      return null;
    });
  };

  return (
    <Container>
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
                introDuration={1.8}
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
            <Image
              src={avatar}
              alt={`${name} — ${title}`}
              width={256}
              height={256}
              priority
              unoptimized
            />
          </div>
          <dl className={styles.details}>
            <div>
              <dt className="hero-meta-label">LOCATION</dt>
              <dd>
                <MapPin aria-hidden="true" />
                {location}
              </dd>
            </div>
            <div>
              <dt className="hero-meta-label">EMAIL</dt>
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

        <div className="mt-6 space-y-4 text-base leading-7 text-neutral-600 sm:mt-7 sm:text-[17px] sm:leading-[1.8] dark:text-neutral-300">
          <p className="text-pretty">{description.intro}</p>
          <p className="text-pretty">
            I’m currently building{' '}
            <a
              href={description.project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-0.5 font-medium text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
            >
              {description.project.name}
              <ArrowUpRight className="self-center" size={15} aria-hidden="true" />
            </a>
            , {description.project.description}.
          </p>
          <p className="text-pretty [&_a]:align-middle">
            {renderDescription(description.stack)}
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
                <Link href={button.href}>
                  {Icon && <Icon />}
                  {button.text}
                </Link>
              </Button>
            );
          })}
          <div className="flex items-center border-l pl-2 sm:gap-1 sm:pl-4">
            {socialLinks.map((link) => (
              <Tooltip key={link.name} delayDuration={0}>
                <TooltipTrigger asChild>
                  <a
                    href={link.href}
                    aria-label={link.name}
                    className="inline-flex size-10 items-center justify-center rounded-xl text-secondary hover:bg-muted hover:text-foreground motion-safe:transition motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span aria-hidden="true" className="block size-5">
                      {link.icon}
                    </span>
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{link.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}
