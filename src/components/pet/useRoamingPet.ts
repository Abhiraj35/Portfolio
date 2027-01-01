import { useEffect, useRef, useState } from 'react';

import type { Species } from './Pet';

// Each hop starts and lands on the baseline, with a short grounded pause.
function rabbitPath(offset: number, hops: number) {
  const frames: Keyframe[] = [];
  for (let i = 0; i < hops; i++) {
    for (const [phase, progress, height] of [
      [0, 0, 0],
      [0.2, 0.25, 14],
      [0.4, 0.5, 19],
      [0.6, 0.75, 14],
      [0.8, 1, 0],
    ]) {
      const x = offset * (1 - (i + progress) / hops);
      frames.push({
        offset: (i + phase) / hops,
        transform: `translate(${x}px,${-height}px)`,
      });
    }
  }
  frames.push({ offset: 1, transform: 'translate(0px,0px)' });
  return frames;
}

const controls =
  'a,button,input,select,textarea,label,summary,video,audio,iframe,[role="button"],[role="link"],[contenteditable],[tabindex],dialog';

export function useRoamingPet(
  active: boolean,
  roaming: boolean,
  kind: Species,
) {
  const panel = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLButtonElement>(null);
  const [action, setAction] = useState<
    'rest' | 'walk' | 'run' | 'happy' | 'sleep'
  >('rest');
  const [score, setScore] = useState(0);
  const [target, setTarget] = useState(0);
  const [left, setLeft] = useState(false);

  useEffect(() => {
    if (!active) return;
    const track = panel.current!;
    const pet = dock.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = track.clientWidth;
    let timer: number;
    let nap: number;
    function postponeNap() {
      clearTimeout(nap);
      if (kind === 'cat' && roaming && !document.hidden) {
        nap = window.setTimeout(() => {
          stop();
          setAction('sleep');
        }, 25000);
      }
    }
    let motion: Animation | undefined;

    // Store the resting point as a percentage, so it survives viewport changes.
    function position(x: number) {
      track.style.setProperty('--x', (100 * x) / width + '%');
    }
    function stop() {
      clearTimeout(timer);
      if (motion) {
        const box = pet.getBoundingClientRect();
        position(box.left + box.width / 2);
        motion.onfinish = null;
        motion.cancel();
        motion = undefined;
      }
    }
    function rest(
      delay = (kind === 'cat' ? 5500 : kind === 'dog' ? 2000 : 3200) +
        Math.random() * 3500,
    ) {
      setAction('rest');
      if (roaming && !reduced.matches && !document.hidden) {
        timer = window.setTimeout(wander, delay);
      }
    }
    function wander() {
      if (
        pet.matches(':focus-visible') ||
        (matchMedia('(hover:hover)').matches && pet.matches(':hover'))
      ) {
        rest();
        return;
      }
      const x = pet.getBoundingClientRect().left + pet.offsetWidth / 2;
      // Keep autonomous walks in the gutters. Deliberate fetches still use the full track.
      const gutter = (width - 704) / 2;
      const margin = pet.offsetWidth / 2 + 10;
      if (gutter > margin * 2) {
        const offset = margin + Math.random() * (gutter - 2 * margin);
        travel(x < width / 2 ? offset : width - offset, false);
      } else {
        const edge = margin + Math.random() * 12;
        travel(x < width / 2 ? edge : width - edge, false);
      }
    }
    function travel(destination: number, fetch: boolean) {
      stop();
      if (fetch) postponeNap();
      const box = pet.getBoundingClientRect();
      const from = box.left + box.width / 2;
      const margin = box.width / 2 + 8;
      const to = Math.max(margin, Math.min(width - margin, destination));
      const distance = Math.abs(to - from);
      setLeft(to < from);
      position(to);
      function arrive() {
        motion = undefined;
        if (!fetch) {
          rest();
          return;
        }
        setScore((s) => s + 1);
        setAction('happy');
        timer = window.setTimeout(() => rest(), 850);
      }
      if (reduced.matches || distance < 2) {
        arrive();
        return;
      }
      setAction(fetch ? 'run' : 'walk');
      if (fetch) setTarget(to);
      const duration = fetch
        ? Math.min(1550, 220 + distance * 1.25)
        : distance * (kind === 'cat' ? 13 : kind === 'dog' ? 6 : 9);
      const rabbit = kind === 'rabbit';
      const hops = Math.max(1, Math.round(duration / (fetch ? 245 : 430)));
      // Animate the offset back to zero. A new tap can interrupt at the visible position.
      motion = pet.animate(
        rabbit
          ? rabbitPath(from - to, hops)
          : [
              { transform: `translateX(${from - to}px)` },
              { transform: 'translateX(0)' },
            ],
        { duration, easing: rabbit ? 'linear' : 'cubic-bezier(.3,.12,.65,1)' },
      );
      motion.onfinish = arrive;
    }
    function call(event: MouseEvent) {
      if (
        !event.detail ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      if (
        !(event.target instanceof Element) ||
        event.target.closest(controls) ||
        window.getSelection()?.isCollapsed === false
      )
        return;
      if (event.clientY < track.getBoundingClientRect().bottom - 145) return;
      travel(event.clientX, true);
    }
    function keyboard(e: KeyboardEvent) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      travel(width * (e.key === 'ArrowLeft' ? 0.15 : 0.85), true);
    }
    // Mobile browser chrome frequently resizes the viewport height mid-scroll.
    // The fixed bottom edge follows it without restarting the walk or nap.
    function resize() {
      const nextWidth = track.clientWidth;
      if (nextWidth === width) return;
      width = nextWidth;
      reset();
      position(width - pet.offsetWidth / 2 - 10);
    }
    function reset() {
      stop();
      postponeNap();
      rest(1800);
    }
    reset();
    pet.addEventListener('keydown', keyboard);
    document.addEventListener('click', call);
    document.addEventListener('visibilitychange', reset);
    window.addEventListener('resize', resize);
    reduced.addEventListener('change', reset);
    return () => {
      stop();
      clearTimeout(nap);
      pet.removeEventListener('keydown', keyboard);
      document.removeEventListener('click', call);
      document.removeEventListener('visibilitychange', reset);
      window.removeEventListener('resize', resize);
      reduced.removeEventListener('change', reset);
    };
  }, [active, roaming, kind]);
  return { panel, dock, action: active ? action : 'rest', score, left, target };
}
