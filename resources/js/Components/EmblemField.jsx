import React from 'react';

/* A set of small line-art SVG "emblems" (creative-studio motifs) that
   drift slowly across a hero background. Pure CSS float animation,
   no JS, no external libs. All icons inherit `currentColor`. */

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

function EmblemWave() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 12 H5 M8 8 V16 M11 5 V19 M14 9 V15 M17 11 V13 M20 12 H21" />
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

function EmblemGlow() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2.5 V5 M12 19 V21.5 M2.5 12 H5 M19 12 H21.5 M5 5 L6.8 6.8 M17.2 17.2 L19 19 M5 19 L6.8 17.2 M17.2 6.8 L19 5" />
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

const EMBLEMS = [
    { C: EmblemPlay,   x: '12%', y: '22%', s: 52, d: 0,    r: -8,  o: 0.5 },
    { C: EmblemCamera, x: '82%', y: '18%', s: 60, d: 1.2,  r: 10,  o: 0.45 },
    { C: EmblemWave,   x: '70%', y: '62%', s: 46, d: 2.4,  r: -14, o: 0.4 },
    { C: EmblemCode,   x: '24%', y: '68%', s: 44, d: 0.8,  r: 12,  o: 0.4 },
    { C: EmblemGlow,   x: '48%', y: '14%', s: 38, d: 3.0,  r: 0,   o: 0.35 },
    { C: EmblemStar,   x: '58%', y: '78%', s: 40, d: 1.8,  r: 18,  o: 0.35 },
    { C: EmblemPlay,   x: '88%', y: '52%', s: 34, d: 4.2,  r: -20, o: 0.3 },
    { C: EmblemGlow,   x: '8%',  y: '48%', s: 30, d: 2.0,  r: 14,  o: 0.3 },
];

export default function EmblemField({ className = '' }) {
    return (
        <div
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
            aria-hidden="true"
        >
            {EMBLEMS.map(({ C, x, y, s, d, r, o }, i) => (
                <div
                    key={i}
                    className="absolute text-champagne"
                    style={{
                        left: x,
                        top: y,
                        opacity: o,
                        animation: `emblem-drift ${10 + i * 2}s ease-in-out ${-d}s infinite`,
                    }}
                >
                    <div
                        style={{
                            width: s,
                            height: s,
                            transform: `rotate(${r}deg)`,
                            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.35))',
                        }}
                    >
                        <C />
                    </div>
                </div>
            ))}
        </div>
    );
}
