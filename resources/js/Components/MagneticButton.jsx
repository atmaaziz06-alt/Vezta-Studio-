import React, { useRef, useCallback } from 'react';
import { Link } from '@inertiajs/react';

/**
 * MagneticButton — button whose child "pulls" toward the cursor while
 * hovering (magnet effect), then springs back on leave.
 */
export default function MagneticButton({ href, className = '', children, strength = 0.35 }) {
    const wrapRef = useRef(null);
    const innerRef = useRef(null);

    const onMove = useCallback((e) => {
        const wrap = wrapRef.current;
        const inner = innerRef.current;
        if (!wrap || !inner) return;
        const rect = wrap.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        inner.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
        inner.style.transition = 'transform 0.15s ease-out';
    }, [strength]);

    const onLeave = useCallback(() => {
        const inner = innerRef.current;
        if (!inner) return;
        inner.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
        inner.style.transform = 'translate(0, 0)';
    }, []);

    const content = (
        <span
            ref={innerRef}
            className="inline-block will-change-transform"
            data-cursor="hover"
        >
            {children}
        </span>
    );

    const wrapClass = `inline-block overflow-hidden rounded-full ${className}`;

    if (href) {
        return (
            <Link
                href={href}
                ref={wrapRef}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                className={wrapClass}
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            ref={wrapRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className={wrapClass}
        >
            {content}
        </button>
    );
}
