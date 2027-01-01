'use client';

import { usePathname } from 'next/navigation';
import { ArrowUp, PawPrint, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { usePetGaze } from './usePetGaze';
import { useRoamingPet } from './useRoamingPet';
import Pet, { pets, type Species } from './Pet';
import styles from './Companion.module.css';

const key = 'portfolio-companion';
const species = Object.keys(pets) as Species[];

export default function Companion() {
  const pathname = usePathname();
  return pathname === '/resume' ? null : <RoamingCompanion />;
}

function RoamingCompanion() {
  const [kind, setKind] = useState<Species>('cat');
  const [mode, setMode] = useState<'hidden' | 'idle' | 'menu'>('hidden');
  const [roaming, setRoaming] = useState(true);
  const { panel, dock, action, score, left, target } = useRoamingPet(
    mode === 'idle',
    roaming,
    kind,
  );
  usePetGaze(
    dock,
    mode === 'idle' && action !== 'sleep',
    action === 'walk' || action === 'run',
  );

  useEffect(() => {
    try {
      setRoaming(localStorage.getItem(key + '-paused') !== 'yes');
      const saved = localStorage.getItem(key);
      const hidden = saved?.startsWith('hidden:');
      const pet = species.find(
        (item) => item === saved?.replace('hidden:', ''),
      );
      if (pet) setKind(pet);
      if (hidden) return;
    } catch {
      /* Storage is optional. */
    }
    setMode('idle');
  }, []);

  function save(value: Species | 'hidden') {
    try {
      localStorage.setItem(key, value === 'hidden' ? 'hidden:' + kind : value);
    } catch {
      /* Keep the current session usable. */
    }
  }
  const close = useCallback(() => {
    setMode('idle');
    requestAnimationFrame(() => dock.current?.focus({ preventScroll: true }));
  }, [dock]);
  useEffect(() => {
    if (mode !== 'menu') return;
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    function dismiss(e: PointerEvent) {
      if (mode === 'menu' && !panel.current?.contains(e.target as Node))
        setMode('idle');
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [mode, close, panel]);

  if (mode === 'hidden')
    return (
      <button
        type="button"
        className={styles.restore}
        title="Show pet"
        aria-label="Show pet"
        onClick={() => {
          save(kind);
          close();
        }}
      >
        <PawPrint size={17} />
      </button>
    );

  return (
    <div
      className={styles.dock}
      ref={panel}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setMode('idle');
      }}
    >
      {action === 'run' && (
        <span
          aria-hidden="true"
          className={styles.ball}
          key={target}
          style={{ left: target }}
        />
      )}
      <button
        type="button"
        className={styles.trigger}
        ref={dock}
        data-motion={action}
        data-kind={kind}
        data-left={left}
        aria-keyshortcuts="ArrowLeft ArrowRight"
        aria-expanded={mode === 'menu'}
        aria-label={`Play with ${pets[kind]} or change pet`}
        onClick={() => setMode(mode === 'menu' ? 'idle' : 'menu')}
      >
        <span
          className={styles.body}
          data-action={action}
          style={{ transform: left ? 'scaleX(1)' : 'scaleX(-1)' }}
        >
          <Pet
            kind={kind}
            sleeping={action === 'sleep'}
            happy={mode === 'menu' || action === 'happy'}
          />
        </span>
        {action === 'sleep' && (
          <span className={styles.zzz} aria-hidden="true">
            z<span>z</span>Z
          </span>
        )}
        {action === 'happy' && (
          <span className={styles.heart} aria-hidden="true">
            ♥
          </span>
        )}
      </button>
      {mode === 'menu' && (
        <div className={styles.menu}>
          <div className={styles.heading}>
            Choose your pet
            <button type="button" aria-label="Close pet menu" onClick={close}>
              <X size={17} />
            </button>
          </div>
          <div className={styles.options}>
            {species.map((item) => (
              <button
                type="button"
                key={item}
                aria-label={pets[item] + ' the ' + item}
                aria-pressed={kind === item}
                onClick={() => {
                  setKind(item);
                  save(item);
                }}
              >
                <Pet kind={item} happy={item === kind} />
                {pets[item]}
              </button>
            ))}
          </div>
          <p className={styles.hint}>
            Tap near the bottom of the page to play fetch.
          </p>
          <button
            type="button"
            className={styles.start}
            onClick={() => {
              setRoaming(!roaming);
              try {
                localStorage.setItem(key + '-paused', roaming ? 'yes' : 'no');
              } catch {
                /* Session only. */
              }
              close();
            }}
          >
            <PawPrint size={16} />{' '}
            {roaming ? 'Pause roaming' : 'Resume roaming'}
          </button>
          {score > 0 && (
            <p className={styles.hint}>
              ♥ {score} {score === 1 ? 'catch' : 'catches'}
            </p>
          )}
          <div className={styles.links}>
            <button
              type="button"
              onClick={() => {
                close();
                window.scrollTo({
                  top: 0,
                  behavior: matchMedia('(prefers-reduced-motion: reduce)')
                    .matches
                    ? 'instant'
                    : 'smooth',
                });
              }}
            >
              Back to top <ArrowUp size={14} />
            </button>
            <button
              type="button"
              title="Restore from the paw in the footer"
              onClick={() => {
                save('hidden');
                setMode('hidden');
              }}
            >
              Hide pet
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
