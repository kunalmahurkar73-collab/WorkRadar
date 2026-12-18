'use client';
import { useEffect, useState } from 'react';

// Design motion spec: local checkmark transition and an 8-particle burst (650ms). Decorative only;
// disabled by prefers-reduced-motion via CSS, hidden from assistive technology.
export function CompletionBurst() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const timer = setTimeout(() => setVisible(false), 900); return () => clearTimeout(timer); }, []);
  if (!visible) return null;
  return (
    <span className="burst" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      {Array.from({ length: 8 }, (_, n) => <i key={n} style={{ ['--n' as string]: n }} />)}
    </span>
  );
}
