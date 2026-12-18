'use client';
import { useEffect } from 'react';

// Pointer-driven card tilt and glow (CSS variables only). Skipped for touch and prefers-reduced-motion.
const SELECTOR = '.card,.metric-card,.priority-result';
export function MotionEffects() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const reset = (el: HTMLElement) => { for (const name of ['--mx', '--my', '--rx', '--ry']) el.style.removeProperty(name); };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const el = (event.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        if (!box.width || !box.height) return;
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        el.style.setProperty('--ry', `${((x - 0.5) * 6).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`);
      });
    };
    const leave = (event: PointerEvent) => {
      const el = (event.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (el && !el.contains(event.relatedTarget as Node | null)) reset(el);
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave, { passive: true });
    return () => { cancelAnimationFrame(frame); document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', leave); };
  }, []);
  return null;
}
