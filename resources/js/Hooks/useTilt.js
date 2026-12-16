import { useRef, useCallback } from 'react';

/**
 * useTilt — 3D card tilt that follows the pointer.
 *
 * Attach the returned `ref` to a card element. Pass `max` (degrees,
 * default 8) to limit the rotation. The element needs `transform-style:
 * preserve-3d` if children should pop out in 3D.
 *
 * @param {number} [max=8] — max rotation in degrees
 * @returns {React.RefObject<HTMLDivElement>}
 */
export default function useTilt(max = 8) {
    const ref = useRef(null);
    const rafRef = useRef(0);

    const onMove = useCallback(
        (e) => {
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;

            cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
                el.style.transition = 'transform 0.1s ease-out';
            });
        },
        [max]
    );

    const onLeave = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        cancelAnimationFrame(rafRef.current);
        el.style.transition = 'transform 0.5s ease';
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    }, []);

    return { ref, onMove, onLeave };
}
