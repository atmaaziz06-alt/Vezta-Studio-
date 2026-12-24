import React, { useRef, useEffect, useState } from 'react';

/**
 * Reveal — wrapper component that fades/slides children in when scrolled
 * into view. Pure CSS transition + IntersectionObserver, no external libs.
 *
 * @param {Object}   props
 * @param {ReactNode}  props.children   — content to reveal
 * @param {number}   [props.delay=0]    — transition-delay in ms
 * @param {string}   [props.className]  — extra classes to merge
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      // SSR / very old browser fallback: show immediately
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
