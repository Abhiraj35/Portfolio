'use client';

import type { TechTextEngine, TechTextProps, TechTextSettings } from './types';
import { useEffect, useMemo, useRef } from 'react';
import { createTechTextEngine } from './tech-text-engine';

import './tech-text.css';

export default function TechText({
  text = 'ShiftCN',
  fontFamily = '',
  fontWeight = 600,
  fontSize = 150,
  letterSpacing = -0.05,
  align = 'center',
  color = 'currentColor',
  accentColor = 'currentColor',
  reveal = 'letter',
  reach = 200,
  softness = 0.7,
  dashLength = 4,
  dashGap = 2,
  lineStyle = 'dashed',
  strokeWidth = 1.5,
  specks = 15,
  selection = true,
  labels = true,
  draggable = true,
  bounce = 0.4,
  clickKick = true,
  intro = 'none',
  introDuration = 2,
  guides = false,
  sweep = true,
  speed = 1,
  className = '',
  style,
}: TechTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<TechTextEngine | null>(null);
  const reducedMotionRef = useRef(false);

  const settings = useMemo<TechTextSettings>(
    () => ({
      text,
      fontFamily,
      fontWeight,
      fontSize,
      letterSpacing,
      color,
      accentColor,
      align,
      reach,
      softness,
      dashLength,
      dashGap,
      strokeWidth,
      lineStyle,
      reveal,
      specks,
      selection,
      labels,
      draggable,
      bounce,
      sweep,
      speed,
      clickKick,
      intro,
      introDuration,
      guides,
    }),
    [
      text,
      fontFamily,
      fontWeight,
      fontSize,
      letterSpacing,
      color,
      accentColor,
      align,
      reach,
      softness,
      dashLength,
      dashGap,
      strokeWidth,
      lineStyle,
      reveal,
      specks,
      selection,
      labels,
      draggable,
      bounce,
      sweep,
      speed,
      clickKick,
      intro,
      introDuration,
      guides,
    ],
  );
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    engineRef.current?.wake();
  }, [settings]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    const engine = createTechTextEngine({
      container,
      canvas,
      settings: () => settingsRef.current,
      reducedMotion: () => reducedMotionRef.current,
    });
    if (!engine) return;
    engineRef.current = engine;

    const onMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
      engine.wake();
    };
    motionQuery.addEventListener('change', onMotionChange);

    const resizeObserver = new ResizeObserver(() => engine.resize());
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) engine.setVisible(entry.isIntersecting);
    });
    intersectionObserver.observe(container);

    const themeObserver = new MutationObserver(() => engine.wake());
    for (const target of [document.documentElement, document.body]) {
      themeObserver.observe(target, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme'],
      });
    }

    const onPointerMove = (event: PointerEvent) => engine.pointerMove(event);
    const onPointerLeave = () => engine.pointerLeave();
    const onPointerDown = (event: PointerEvent) => engine.pointerDown(event);
    const onPointerUp = (event: PointerEvent) => engine.pointerUp(event);
    const passive = { passive: true };
    container.addEventListener('pointermove', onPointerMove, passive);
    container.addEventListener('pointerenter', onPointerMove, passive);
    container.addEventListener('pointerdown', onPointerDown, passive);
    container.addEventListener('pointerup', onPointerUp, passive);
    container.addEventListener('pointercancel', onPointerUp, passive);
    container.addEventListener('pointerleave', onPointerLeave, passive);

    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerenter', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={['tech-text', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={text}
      style={style}
    >
      <canvas ref={canvasRef} className="tech-text-canvas" aria-hidden="true" />
    </div>
  );
}

export type {
  TechTextAlign,
  TechTextIntro,
  TechTextLineStyle,
  TechTextProps,
  TechTextReveal,
} from './types';
