'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { CSSProperties } from 'react';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

const DIRECTIONS = [
  'up-left',
  'up',
  'up-right',
  'left',
  'center',
  'right',
  'down-left',
  'down',
  'down-right',
] as const;

type Direction = (typeof DIRECTIONS)[number];

// Clockwise from the right, matching atan2 with y pointing down.
const CLOCKWISE: Direction[] = [
  'right',
  'down-right',
  'down',
  'down-left',
  'left',
  'up-left',
  'up',
  'up-right',
];
const SECTOR = (Math.PI * 2) / CLOCKWISE.length;
const HYSTERESIS = 0.08;
const DEAD_ZONE = 70;
const TURN_MS = 110;

const SUNGLASSES_MS = 2000;

function Sunglasses() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 175 175"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <path
        d="M55 87 48 89M120 87l7 2M82 89q5-4 11 0"
        fill="none"
        stroke="#100f11"
        strokeWidth="4"
      />
      <g fill="#11141c" stroke="#08090d" strokeWidth="3" strokeLinejoin="round">
        <path d="M53 83Q67 80 84 84L82 96Q80 104 72 104H65Q58 104 56 97Z" />
        <path d="M122 83Q108 80 91 84L93 96Q95 104 103 104H110Q117 104 119 97Z" />
      </g>
      <path
        d="M59 86Q67 84 80 87M95 87Q108 84 116 86"
        stroke="#49576b"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M62 95l7-8m-2 11 9-10m22 7 7-8m-2 11 9-10"
        stroke="#afceef"
        strokeWidth="2.4"
        opacity=".65"
      />
    </svg>
  );
}

// background-size 300% makes each cell a clean 0/50/100% step on both axes.
function cell(index: number): CSSProperties {
  return {
    backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`,
  };
}

function wrap(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

const layer: CSSProperties = {
  position: 'absolute',
  inset: 0,
  backgroundSize: '300% 300%',
  backgroundRepeat: 'no-repeat',
};

export type MascotProps = {
  /** The 3x3 sheet of head directions. A served path, or an imported image. */
  directions: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
  /** What a screen reader calls it. */
  label?: string;
};

export function Mascot(props: MascotProps) {
  const { directions, size = 140, className, style, label = 'mascot' } = props;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const fadeLayerRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const directionRef = useRef<Direction>('center');
  const fadeIdRef = useRef(0);
  const [direction, setDirection] = useState<Direction>('center');
  const [fade, setFade] = useState<{ from: Direction; id: number } | null>(
    null,
  );
  const [wearingGlasses, setWearingGlasses] = useState(false);

  // The new direction is immediate; the outgoing head only dissolves over it.
  const turn = useCallback((next: Direction) => {
    if (directionRef.current === next) return;
    const from = directionRef.current;
    directionRef.current = next;
    setDirection(next);
    setFade({ from, id: ++fadeIdRef.current });
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!fade || !fadeLayerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = fadeLayerRef.current.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: TURN_MS, easing: 'ease-out' },
    );
    return () => animation.cancel();
  }, [fade]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    let sector = -1;
    let pointer: { x: number; y: number } | null = null;

    const aim = () => {
      const button = buttonRef.current;
      if (!button || !pointer) {
        sector = -1;
        turn('center');
        return;
      }

      const box = button.getBoundingClientRect();
      const dx = pointer.x - (box.left + box.width / 2);
      const dy = pointer.y - (box.top + box.height / 2);

      if (Math.hypot(dx, dy) < DEAD_ZONE) {
        sector = -1;
        turn('center');
        return;
      }

      // Hold the current sector until the pointer is well past its edge.
      const angle = Math.atan2(dy, dx);
      if (
        sector !== -1 &&
        Math.abs(wrap(angle - sector * SECTOR)) < SECTOR / 2 + HYSTERESIS
      ) {
        return;
      }

      sector =
        (Math.round(angle / SECTOR) + CLOCKWISE.length) % CLOCKWISE.length;
      turn(CLOCKWISE[sector]);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      aim();
    };

    const reset = () => {
      pointer = null;
      aim();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', aim, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', aim);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
    };
  }, [turn]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function showSunglasses() {
    window.clearTimeout(timer.current);
    setWearingGlasses(true);
    timer.current = window.setTimeout(
      () => setWearingGlasses(false),
      SUNGLASSES_MS,
    );
  }

  // Inline styles so the file drops into any project without a CSS framework.
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={showSunglasses}
      aria-label={`Put sunglasses on the ${label}`}
      className={className}
      style={{
        position: 'relative',
        display: 'block',
        flexShrink: 0,
        width: size,
        height: size,
        padding: 0,
        // Callers passing a className style the border themselves.
        ...(className ? {} : { border: 0 }),
        background: 'transparent',
        appearance: 'none',
        cursor: 'pointer',
        userSelect: 'none',
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          ...layer,
          backgroundImage: `url(${directions})`,
          ...cell(DIRECTIONS.indexOf(wearingGlasses ? 'center' : direction)),
        }}
      />
      {!wearingGlasses && fade && (
        <span
          key={fade.id}
          ref={fadeLayerRef}
          style={{
            ...layer,
            backgroundImage: `url(${directions})`,
            ...cell(DIRECTIONS.indexOf(fade.from)),
            opacity: 0,
            pointerEvents: 'none',
          }}
        />
      )}
      {wearingGlasses && <Sunglasses />}
    </button>
  );
}
