'use client';

import { leetCodeConfig as config } from '@/config/LeetCode';
import { ArrowUpRight, Check, RotateCw } from 'lucide-react';
import { memo, useEffect, useMemo, useState } from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Button } from '../ui/button';
import styles from './LeetCode.module.css';

type Difficulty = {
  easy: number;
  medium: number;
  hard: number;
};

type RecentSubmission = {
  id: string;
  title: string;
  slug: string;
  timestamp: number;
  lang: string;
};

type Activity = {
  totalSolved: number;
  ranking: number | null;
  difficulty: Difficulty | null;
  submissionCalendar: Record<string, number>;
  recentSubmissions: RecentSubmission[];
};

type ActivityResponse = {
  status?: string;
  totalSolved?: number;
  ranking?: number | null;
  difficulty?: Partial<Difficulty> | null;
  submissionCalendar?: Record<string, number>;
  recentSubmissions?: Array<
    Partial<RecentSubmission> & { id?: string; timestamp?: number }
  >;
};

type Day = {
  index: number;
  date: Date;
  timestamp: number;
  count: number;
  level: number;
};

const dayMs = 86400000;
const levels = [0, 1, 2, 4, 7];
const weekCount = 53;
const submissionSkeletonRows = 5;

const languageLabels: Record<string, string> = {
  bash: 'Bash',
  c: 'C',
  cpp: 'C++',
  csharp: 'C#',
  dart: 'Dart',
  elixir: 'Elixir',
  erlang: 'Erlang',
  golang: 'Go',
  java: 'Java',
  javascript: 'JavaScript',
  kotlin: 'Kotlin',
  mysql: 'MySQL',
  php: 'PHP',
  python: 'Python',
  python3: 'Python 3',
  racket: 'Racket',
  ruby: 'Ruby',
  rust: 'Rust',
  scala: 'Scala',
  sql: 'SQL',
  swift: 'Swift',
  typescript: 'TypeScript',
};

function formatLanguage(lang: string) {
  return (
    languageLabels[lang] ?? lang.replace(/^./, (letter) => letter.toUpperCase())
  );
}

function formatSubmissionDate(timestamp: number) {
  const date = new Date(timestamp * 1000);
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year:
      date.getUTCFullYear() === new Date().getUTCFullYear()
        ? undefined
        : 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function RecentSubmissions({
  submissions,
}: {
  submissions: RecentSubmission[];
}) {
  return (
    <div className={styles.recent}>
      <div className={styles.recentHeader}>
        <h3>Recent accepted submissions</h3>
        <span>{submissions.length} latest</span>
      </div>
      <ul className={styles.submissions}>
        {submissions.map((submission) => (
          <li key={submission.id}>
            <a
              className={styles.submissionLink}
              href={`https://leetcode.com/problems/${submission.slug}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Check aria-hidden="true" size={13} strokeWidth={2.5} />
              <span className={styles.submissionTitle}>{submission.title}</span>
            </a>
            <span className={styles.language}>
              {formatLanguage(submission.lang)}
            </span>
            <time
              dateTime={new Date(submission.timestamp * 1000).toISOString()}
            >
              {formatSubmissionDate(submission.timestamp)}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}

function buildCalendar(
  submissionCalendar: Activity['submissionCalendar'],
  today: number,
) {
  const start = today - 364 * dayMs;
  const offset = new Date(start).getUTCDay();
  const days: Day[] = Array.from({ length: 365 }, (_, index) => {
    const timestamp = start + index * dayMs;
    const count = submissionCalendar[timestamp / 1000] ?? 0;
    return {
      index,
      date: new Date(timestamp),
      timestamp,
      count,
      level: levels.filter((min) => count >= min).length - 1,
    };
  });
  const weeks = Array.from({ length: weekCount }, (_, week) => {
    const slots = Array.from({ length: 7 }, (_, weekday) => {
      const index = week * 7 + weekday - offset;
      return index >= 0 && index < days.length ? days[index] : null;
    });
    const monthStart =
      slots.find((day) => day?.date.getUTCDate() === 1)?.date ?? null;
    return { week, slots, monthStart };
  });

  const activeDays = days.filter((day) => day.count > 0).length;
  const yearSubmissions = days.reduce((total, day) => total + day.count, 0);
  return { days, weeks, activeDays, yearSubmissions };
}

const formatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

// Only the previously selected week and the new one need to update.
const CalendarWeek = memo(function CalendarWeek({
  data: { week, slots, monthStart },
  selected,
  onSelect,
}: {
  data: ReturnType<typeof buildCalendar>['weeks'][number];
  selected: number | null;
  onSelect: (index: number) => void;
}) {
  return (
    <div className={styles.week}>
      {week === 0 && (
        <div className={styles.weekdays} aria-hidden="true">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
      )}
      {monthStart && (
        <span className={styles.month}>
          {config.months[monthStart.getUTCMonth()]}
        </span>
      )}
      {slots.map((slot, weekday) =>
        slot ? (
          <span
            key={slot.timestamp}
            className={styles.cell}
            data-level={slot.level}
            data-selected={selected === slot.index}
            onPointerEnter={() => onSelect(slot.index)}
            onPointerDown={() => onSelect(slot.index)}
          />
        ) : (
          <span
            key={`empty-${weekday}`}
            className={styles.empty}
            aria-hidden="true"
          />
        ),
      )}
    </div>
  );
});

function Calendar({
  submissionCalendar,
  totalSolved,
  ranking,
  difficulty,
  recentSubmissions,
}: Activity) {
  const [selected, setSelected] = useState<number | null>(null);
  // LeetCode keys each day's submissions by midnight UTC, in seconds.
  const today = Math.floor(Date.now() / dayMs) * dayMs;
  const { days, weeks, activeDays, yearSubmissions } = useMemo(
    () => buildCalendar(submissionCalendar, today),
    [submissionCalendar, today],
  );
  const day = days[selected ?? days.length - 1];
  const summary = `${formatter.format(day.date)} · ${day.count} submission${day.count === 1 ? '' : 's'}`;

  return (
    <>
      <div className={styles.summary}>
        <div className={styles.solved}>
          <p>
            <strong>{totalSolved.toLocaleString('en')}</strong> problems solved
          </p>
          {difficulty && (
            <ul
              className={styles.difficulty}
              aria-label="Problems solved by difficulty"
            >
              <li data-difficulty="easy">
                <i aria-hidden="true" />
                Easy <b>{difficulty.easy.toLocaleString('en')}</b>
              </li>
              <li data-difficulty="medium">
                <i aria-hidden="true" />
                Medium <b>{difficulty.medium.toLocaleString('en')}</b>
              </li>
              <li data-difficulty="hard">
                <i aria-hidden="true" />
                Hard <b>{difficulty.hard.toLocaleString('en')}</b>
              </li>
            </ul>
          )}
        </div>
        <dl className={styles.metrics}>
          <div>
            <dt>Active days</dt>
            <dd>{activeDays.toLocaleString('en')}</dd>
          </div>
          <div>
            <dt>Submissions</dt>
            <dd>{yearSubmissions.toLocaleString('en')}</dd>
          </div>
          {ranking !== null && (
            <div>
              <dt>Global rank</dt>
              <dd>#{ranking.toLocaleString('en')}</dd>
            </div>
          )}
        </dl>
      </div>
      <div
        className={styles.chart}
        role="slider"
        tabIndex={0}
        aria-label="Daily submissions over the last 365 days"
        aria-valuemin={0}
        aria-valuemax={days.length - 1}
        aria-valuenow={selected ?? days.length - 1}
        aria-valuetext={summary}
        onFocus={() => setSelected((current) => current ?? days.length - 1)}
        onBlur={() => setSelected(null)}
        onPointerLeave={(event) => {
          if (
            event.pointerType === 'mouse' &&
            !event.currentTarget.matches(':focus-visible')
          )
            setSelected(null);
        }}
        onKeyDown={(event) => {
          const current = selected ?? days.length - 1;
          const positions: Record<string, number> = {
            ArrowLeft: current - 7,
            ArrowRight: current + 7,
            ArrowUp: current - 1,
            ArrowDown: current + 1,
            Home: 0,
            End: days.length - 1,
          };
          if (Object.hasOwn(positions, event.key)) {
            event.preventDefault();
            setSelected(
              Math.max(0, Math.min(days.length - 1, positions[event.key])),
            );
          }
        }}
      >
        {weeks.map((data) => (
          <CalendarWeek
            key={data.week}
            data={data}
            selected={
              selected !== null &&
              data.slots.some((slot) => slot?.index === selected)
                ? selected
                : null
            }
            onSelect={setSelected}
          />
        ))}
      </div>
      <div className={styles.caption}>
        <span>{selected === null ? 'Last 365 days' : summary}</span>
        <span className={styles.legend}>
          Less
          {levels.map((_, level) => (
            <i key={level} data-level={level} />
          ))}
          More
        </span>
      </div>
      {recentSubmissions.length > 0 && (
        <RecentSubmissions submissions={recentSubmissions} />
      )}
    </>
  );
}

function ActivitySkeleton() {
  return (
    <div className={styles.skeleton} aria-hidden="true">
      <div className={styles.summary}>
        <div className={styles.solved}>
          <div className={styles.skeletonHeading}>
            <span
              className={`${styles.skeletonBlock} ${styles.skeletonNumber}`}
            />
            <span
              className={`${styles.skeletonBlock} ${styles.skeletonLabel}`}
            />
          </div>
          <div className={styles.skeletonChips}>
            {Array.from({ length: 3 }, (_, chip) => (
              <span
                key={chip}
                className={`${styles.skeletonBlock} ${styles.skeletonChip}`}
              />
            ))}
          </div>
        </div>
        <div className={styles.metrics}>
          {Array.from({ length: 3 }, (_, metric) => (
            <div key={metric} className={styles.metricSkeleton}>
              <span
                className={`${styles.skeletonBlock} ${styles.skeletonMetricLabel}`}
              />
              <span
                className={`${styles.skeletonBlock} ${styles.skeletonMetricValue}`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className={`${styles.chart} ${styles.chartSkeleton}`}>
        {Array.from({ length: weekCount }, (_, week) => (
          <div key={week} className={styles.skeletonWeek} />
        ))}
      </div>
      <div className={styles.caption}>
        <span className={`${styles.skeletonBlock} ${styles.skeletonCaption}`} />
      </div>
      <div className={styles.recent}>
        <div className={styles.recentHeader}>
          <span
            className={`${styles.skeletonBlock} ${styles.skeletonRecentTitle}`}
          />
        </div>
        <ul className={styles.submissions}>
          {Array.from({ length: submissionSkeletonRows }, (_, row) => (
            <li key={row} className={styles.submissionSkeleton}>
              <span
                className={`${styles.skeletonBlock} ${styles.skeletonSubmissionTitle}`}
              />
              <span
                className={`${styles.skeletonBlock} ${styles.skeletonSubmissionMeta}`}
              />
              <span
                className={`${styles.skeletonBlock} ${styles.skeletonSubmissionMeta} ${styles.skeletonSubmissionDate}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function LeetCode() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          `${config.apiUrl}?username=${encodeURIComponent(config.username)}`,
          { signal: controller.signal, priority: 'low' },
        );
        if (!response.ok) throw new Error('Failed to load activity');
        const data = (await response.json()) as ActivityResponse;
        if (
          data.status !== 'success' ||
          !data.submissionCalendar ||
          (!data.totalSolved && !Object.keys(data.submissionCalendar).length)
        ) {
          throw new Error('No activity returned');
        }

        const difficulty = data.difficulty
          ? {
              easy: Number(data.difficulty.easy) || 0,
              medium: Number(data.difficulty.medium) || 0,
              hard: Number(data.difficulty.hard) || 0,
            }
          : null;
        const recentSubmissions = (data.recentSubmissions ?? [])
          .filter(
            (submission): submission is RecentSubmission =>
              Boolean(submission.id) &&
              Boolean(submission.title) &&
              Boolean(submission.slug) &&
              typeof submission.timestamp === 'number' &&
              Number.isFinite(submission.timestamp) &&
              Boolean(submission.lang),
          )
          .slice(0, submissionSkeletonRows);

        if (!controller.signal.aborted) {
          setActivity({
            totalSolved: Number(data.totalSolved) || 0,
            ranking: typeof data.ranking === 'number' ? data.ranking : null,
            difficulty,
            submissionCalendar: data.submissionCalendar,
            recentSubmissions,
          });
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  return (
    <Container className="mt-20">
      <div className={styles.header}>
        <SectionHeading subHeading="Problem solving" heading={config.title} />
        <a
          href={config.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.profile}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path
              stroke="var(--foreground)"
              d="M15 2 4.5 12.5Q2 15 4.5 17.5L8 21"
            />
            <path stroke="#f59e0b" d="m8 9 2-2q3-3 6 0l2 2M8 21q4 3 8-1l2-2" />
            <path stroke="#9299a3" d="M12 14h9" />
          </svg>
          {config.username}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className={styles.panel}>
        {activity ? (
          <Calendar {...activity} />
        ) : failed ? (
          <div className={styles.status} role="status">
            <p className={styles.statusTitle}>{config.errorState.title}</p>
            <p className={styles.statusDescription}>
              {config.errorState.description}
            </p>
            <div className={styles.statusActions}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFailed(false);
                  setActivity(null);
                  setAttempt((n) => n + 1);
                }}
              >
                <RotateCw aria-hidden="true" /> Try again
              </Button>
              <a
                href={config.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.statusLink}
              >
                {config.errorState.buttonText}
              </a>
            </div>
          </div>
        ) : (
          <div role="status">
            <span className="sr-only">{config.loadingState.description}</span>
            <ActivitySkeleton />
          </div>
        )}
      </div>
    </Container>
  );
}
