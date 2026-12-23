import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { PAGE_H, PAGE_W } from './pageSize';

/** Affiche une page A4 (794 px de large) réduite pour tenir dans la largeur disponible. */
export default function ScaledPage({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(PAGE_H);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const update = () => {
      const width = wrap.clientWidth;
      if (width === 0) return; // onglet masqué : on garde la dernière échelle
      const next = Math.min(1, width / PAGE_W);
      setScale(next);
      setHeight(inner.offsetHeight * next);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(wrap);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="mx-auto w-full" style={{ maxWidth: PAGE_W }}>
      <div style={{ height }}>
        <div
          ref={innerRef}
          style={{ width: PAGE_W, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
