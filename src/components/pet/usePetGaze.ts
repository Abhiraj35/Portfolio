import { useEffect, useRef, type RefObject } from 'react';

// CSS eases the eyes and head between samples. No frame loop while stationary.
export function usePetGaze(
  dock: RefObject<HTMLButtonElement | null>,
  awake: boolean,
  moving: boolean,
) {
  const schedule = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!awake) return;
    const pet = dock.current!;
    const enabled = matchMedia(
      '(any-pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let cursor: PointerEvent | undefined;
    let frame = 0;
    let last = 0;

    function update(time: number) {
      frame = 0;
      if (!cursor) return;
      // Cap gaze sampling at about 30 Hz even on high-refresh screens.
      if (time - last < 32) {
        queue();
        return;
      }
      last = time;
      const box = pet.getBoundingClientRect();
      const dx = cursor.clientX - box.left - box.width / 2;
      const dy = cursor.clientY - box.top - box.height * 0.48;
      const distance = Math.hypot(dx, dy);
      const scale = Math.hypot(distance, 55);
      pet.style.setProperty('--look-x', (dx / scale).toFixed(2));
      pet.style.setProperty('--look-y', (dy / scale).toFixed(2));
      pet.toggleAttribute('data-near', distance < 145);
      const motion = pet.dataset.motion;
      if (motion === 'walk' || motion === 'run') queue();
    }
    function queue() {
      if (cursor && !frame) frame = requestAnimationFrame(update);
    }
    function follow(event: PointerEvent) {
      if (event.pointerType === 'touch') return;
      cursor = event;
      queue();
    }
    function reset() {
      cursor = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      pet.style.removeProperty('--look-x');
      pet.style.removeProperty('--look-y');
      pet.removeAttribute('data-near');
    }
    let listeners: AbortController | undefined;
    function sync() {
      listeners?.abort();
      if (!enabled.matches || document.hidden) {
        if (cursor) reset();
        return;
      }
      listeners = new AbortController();
      const { signal } = listeners;
      window.addEventListener('pointermove', follow, { signal });
      document.documentElement.addEventListener('pointerleave', reset, {
        signal,
      });
      window.addEventListener('blur', reset, { signal });
    }
    schedule.current = queue;
    sync();
    enabled.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      schedule.current = null;
      listeners?.abort();
      enabled.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      if (cursor) reset();
    };
  }, [dock, awake]);

  useEffect(() => {
    schedule.current?.();
  }, [moving]);
}
