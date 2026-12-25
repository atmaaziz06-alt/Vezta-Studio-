import React, { useRef, useEffect, useState } from 'react';

/* Satu shared IntersectionObserver untuk seluruh halaman agar tidak membuat
   puluhan observer terpisah yang membebani main thread saat scroll. */
let sharedObserver = null;
const callbacks = new WeakMap();

function getObserver() {
    if (sharedObserver || typeof IntersectionObserver === 'undefined') {
        return sharedObserver;
    }
    sharedObserver = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    const cb = callbacks.get(entry.target);
                    if (cb) {
                        cb();
                        callbacks.delete(entry.target);
                    }
                    sharedObserver.unobserve(entry.target);
                }
            }
        },
        { threshold: 0.01, rootMargin: '120px 0px' }
    );
    return sharedObserver;
}

export default function Reveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    const cappedDelay = Math.min(delay, 60);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const obs = getObserver();
        if (!obs) {
            setVisible(true);
            return;
        }
        callbacks.set(node, () => setVisible(true));
        obs.observe(node);
        return () => {
            callbacks.delete(node);
            obs.unobserve(node);
        };
    }, []);

    return (
        <div
            ref={ref}
            className={`h-full transition-[opacity,transform] duration-250 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            } ${className}`}
            style={cappedDelay ? { transitionDelay: `${cappedDelay}ms` } : undefined}
        >
            {children}
        </div>
    );
}
