import React from 'react';

function EmblemPlay() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M10 8.5 L15.5 12 L10 15.5 Z" fill="currentColor" stroke="none" opacity="0.35" />
        </svg>
    );
}

function EmblemCamera() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="6" width="18" height="13" rx="2" />
            <circle cx="12" cy="12.5" r="3.5" />
            <path d="M8 6 L9.5 3.5 H14.5 L16 6" />
        </svg>
    );
}

function EmblemCode() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 6 L3 12 L8 18 M16 6 L21 12 L16 18 M13.5 4 L10.5 20" />
        </svg>
    );
}

function EmblemStar() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3 L14 9.5 L20.5 11.5 L14 13.5 L12 20 L10 13.5 L3.5 11.5 L10 9.5 Z" />
        </svg>
    );
}

/* 4 emblem ringan dengan animasi GPU translate3d murni (tanpa filter drop-shadow)
   dan hanya aktif di layar tablet/desktop agar performa HP tetap ringan 60fps. */
const EMBLEMS = [
    { C: EmblemPlay,   x: '10%', y: '22%', s: 44, dur: 7,  delay: 0,   o: 0.35 },
    { C: EmblemCamera, x: '84%', y: '18%', s: 48, dur: 9,  delay: 1.5, o: 0.32 },
    { C: EmblemCode,   x: '16%', y: '72%', s: 40, dur: 8,  delay: 0.8, o: 0.28 },
    { C: EmblemStar,   x: '78%', y: '74%', s: 38, dur: 10, delay: 2.2, o: 0.28 },
];

export default function EmblemField({ className = '' }) {
    return (
        <div
            className={`pointer-events-none absolute inset-0 hidden overflow-hidden md:block ${className}`}
            aria-hidden="true"
        >
            {EMBLEMS.map(({ C, x, y, s, dur, delay, o }, i) => (
                <div
                    key={i}
                    className="absolute text-champagne"
                    style={{
                        left: x,
                        top: y,
                        opacity: o,
                        width: s,
                        height: s,
                        animation: `emblem-float ${dur}s ease-in-out ${-delay}s infinite`,
                    }}
                >
                    <C />
                </div>
            ))}
        </div>
    );
}
