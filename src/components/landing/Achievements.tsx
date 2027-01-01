import { ArrowUpRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function Achievements() {
  return (
    <Container className="mt-16">
      <SectionHeading heading="Open source & achievements" />
      <ul className="mt-3 divide-y">
        <li className="py-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-semibold">JobSync</h3>
            <time className="text-sm text-secondary" dateTime="2025-08-07">
              Aug 2025
            </time>
          </div>
          <p className="mt-1 text-secondary">
            I added Google sign-in with Passport.js and stored user profiles in
            MongoDB.
          </p>
          <a
            className="mt-2 inline-flex items-center gap-1 text-sm underline underline-offset-4"
            href="https://github.com/adityagarwal15/JobSync/pull/214" target="_blank" rel="noopener noreferrer"
          >
            Merged pull request #214{' '}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
        <li className="py-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-semibold">HIT-A-THON</h3>
            <span className="text-sm text-secondary">2nd place</span>
          </div>
          <p className="mt-1 text-secondary">
            Runner-up at Haldia Institute of Technology’s intercollegiate
            hackathon.
          </p>
        </li>
      </ul>
    </Container>
  );
}
