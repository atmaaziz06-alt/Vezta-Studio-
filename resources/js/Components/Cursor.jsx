import React, { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Hide on coarse pointer (touch devices)
    const coarse = window.matchMedia('(pointer: coarse)');
    if (coarse.matches) return;

    setVisible(true);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    let raf;
    let scale = 1;
    let glow = false;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }

      // Determine hover state from event target
      const el = e.target;
      const interactive = el.closest('a, button, [role="button"]');
      const dataHover = el.closest('[data-cursor="hover"]');

      if (dataHover) {
        scale = 1.5;
        glow = true;
      } else if (interactive) {
        scale = 0.8;
        glow = false;
      } else {
        scale = 1;
        glow = false;
      }
    };

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.15;
      ring.y += (target.y - ring.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.boxShadow = glow
          ? '0 0 20px rgba(198, 167, 110, 0.45)'
          : 'none';
        ringRef.current.style.borderColor = glow
          ? 'rgba(198, 167, 110, 0.8)'
          : 'rgba(198, 167, 110, 0.5)';
      }

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Dot — precise 8px champagne */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          width: 8,
          height: 8,
          backgroundColor: '#C6A76E',
          left: 0,
          top: 0,
          transition: 'opacity 0.4s ease',
          opacity: 1,
          willChange: 'transform',
        }}
      />

      {/* Ring — 40px lerp delay, semi-transparent */}
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9999] rounded-full border"
        style={{
          width: 40,
          height: 40,
          borderColor: 'rgba(198, 167, 110, 0.5)',
          borderWidth: 1.5,
          left: 0,
          top: 0,
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
          opacity: 1,
          willChange: 'transform',
          boxShadow: 'none',
        }}
      />
    </>
  );
}
