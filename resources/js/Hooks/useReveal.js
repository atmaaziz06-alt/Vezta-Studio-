import { useCallback, useRef } from 'react';

/**
 * useReveal — IntersectionObserver-based reveal hook.
 *
 * @param {Object} [options]
 * @param {number} [options.threshold=0.15] — visibility fraction to trigger
 * @param {number} [options.delay=0] — base transition-delay in ms
 * @param {number} [options.stagger=0] — incremental delay per child (ms)
 * @returns {Function} ref callback to attach to a container element
 */
export default function useReveal({ threshold = 0.15, delay = 0, stagger = 0 } = {}) {
  const observerRef = useRef(null);

  const refCallback = useCallback(
    (node) => {
      if (!node) return;

      // Disconnect any prior observer (re-render safety)
      if (observerRef.current) observerRef.current.disconnect();

      const targets = stagger > 0 ? Array.from(node.children) : [node];
      const visibleClass = 'reveal-visible';

      const applyBase = (el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        if (delay || stagger) {
          el.style.transitionDelay = `${delay + index * stagger}ms`;
        }
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              const index = stagger > 0 ? Array.prototype.indexOf.call(node.children, el) : 0;
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
              el.classList.add(visibleClass);
              // Clean up
              observer.unobserve(el);
            }
          });
        },
        { threshold }
      );

      // Apply initial hidden state
      targets.forEach((child, i) => {
        if (stagger > 0) {
          applyBase(child, i);
          observer.observe(child);
        } else {
          applyBase(node, 0);
          observer.observe(node);
        }
      });

      observerRef.current = observer;
    },
    [threshold, delay, stagger]
  );

  return refCallback;
}
