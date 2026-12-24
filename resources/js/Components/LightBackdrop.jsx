import React from 'react';

/* ----------------------------------------------------------------
   LightBackdrop — elegant visual texture for light/ivory sections.

   Layers (bottom → top):
     1. Soft champagne radial wash   (full-width, very diffused)
     2. Fine dot grid               (tactile, barely visible)
     3. Floating line-art emblems   (creative-studio + web motifs:
                                      globe, code, layout, pixel,
                                      signal, database, terminal,
                                      cloud, cursor, API link)
     4. Two large faint rings       (geometric anchors)

   Pure CSS + inline SVG. No JS, no external assets.
   Must be rendered inside a `relative` parent.

   Mobile: `.light-backdrop` CSS rules (in app.css) shrink emblems
   to 55% and dim them, keeping them at the section edges so they
   never cover content on narrow viewports.
---------------------------------------------------------------- */

/* ---------- emblem icons (line-art, stroke inherits currentColor) ---------- */

function EmblemGlobe() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="4.5" ry="9" />
            <path d="M3.5 12 H20.5" />
            <path d="M5.5 7.5 H18.5" />
            <path d="M5.5 16.5 H18.5" />
        </svg>
    );
}

function EmblemCode() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7 L4 12 L9 17" />
            <path d="M15 7 L20 12 L15 17" />
            <path d="M13.5 4 L10.5 20" />
        </svg>
    );
}

function EmblemLayout() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="9" x2="9" y2="20" />
        </svg>
    );
}

function EmblemPixel() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4"  y="4"  width="4.5" height="4.5" rx="0.5" />
            <rect x="10" y="4"  width="4.5" height="4.5" rx="0.5" />
            <rect x="16" y="4"  width="4.5" height="4.5" rx="0.5" />
            <rect x="4"  y="10" width="4.5" height="4.5" rx="0.5" />
            <rect x="10" y="10" width="4.5" height="4.5" rx="0.5" />
            <rect x="16" y="10" width="4.5" height="4.5" rx="0.5" />
            <rect x="4"  y="16" width="4.5" height="4.5" rx="0.5" />
            <rect x="10" y="16" width="4.5" height="4.5" rx="0.5" />
            <rect x="16" y="16" width="4.5" height="4.5" rx="0.5" />
        </svg>
    );
}

function EmblemSignal() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="18" r="2" />
            <path d="M8 14 A6 6 0 0 1 16 14" />
            <path d="M5 11 A10 10 0 0 1 19 11" />
            <path d="M2.5 8 A14 14 0 0 1 21.5 8" />
        </svg>
    );
}

function EmblemDatabase() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="5.5" rx="8" ry="3" />
            <path d="M4 5.5 V18.5 C4 19.83 7.58 21 12 21 C16.42 21 20 19.83 20 18.5 V5.5" />
            <path d="M4 12 C4 13.33 7.58 14.5 12 14.5 C16.42 14.5 20 13.33 20 12" />
        </svg>
    );
}

function EmblemTerminal() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M7 9 L11 12 L7 15" />
            <line x1="12" y1="15" x2="17" y2="15" />
        </svg>
    );
}

function EmblemCloud() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 18 A4.5 4.5 0 0 1 6.5 9.1 A6 6 0 0 1 18 10 A4.5 4.5 0 0 1 17 18.9" />
            <path d="M9 21 H15" />
        </svg>
    );
}

function EmblemCursor() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4 L19 11 L12.5 12.5 L10 19.5 Z" />
        </svg>
    );
}

function EmblemApi() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 14 A3.5 3.5 0 0 0 14 10 L18 6" />
            <path d="M14 18 A3.5 3.5 0 0 0 10 14 L6 18" />
            <line x1="4" y1="4" x2="7" y2="4" />
            <line x1="4" y1="4" x2="4" y2="7" />
            <line x1="20" y1="20" x2="17" y2="20" />
            <line x1="20" y1="20" x2="20" y2="17" />
        </svg>
    );
}

/* ----------------------------------------------------------------
   Emblem positions — x/y are percentages of the container.
   Each emblem has:
     s — desktop size (px)
     o — desktop opacity
     d — drift animation delay (negative = mid-cycle)
   Mobile: CSS in app.css applies scale(0.55) + opacity 0.55
   via `.light-backdrop .emblem-item` — no JS needed.
---------------------------------------------------------------- */
const EMBLEMS = [
    { C: EmblemGlobe,    x: '4%',    y: '8%',    s: 42, o: 0.42, d: 0   },
    { C: EmblemCode,     x: '92%',   y: '5%',    s: 44, o: 0.45, d: 1.4 },
    { C: EmblemSignal,   x: '50%',   y: '3%',    s: 34, o: 0.36, d: 2.8 },
    { C: EmblemDatabase, x: '4%',    y: '46%',   s: 38, o: 0.34, d: 4.2 },
    { C: EmblemTerminal, x: '91%',   y: '42%',   s: 38, o: 0.36, d: 5.6 },
    { C: EmblemCloud,    x: '7%',    y: '82%',   s: 36, o: 0.32, d: 7.0 },
    { C: EmblemLayout,   x: '89%',   y: '80%',   s: 40, o: 0.34, d: 8.4 },
    { C: EmblemPixel,    x: '50%',   y: '94%',   s: 32, o: 0.30, d: 9.8 },
    { C: EmblemCursor,   x: '28%',   y: '90%',   s: 28, o: 0.30, d: 11.2 },
    { C: EmblemApi,      x: '70%',   y: '92%',   s: 32, o: 0.32, d: 12.6 },
];

export default function LightBackdrop({ className = '' }) {
    return (
        <div
            className={`light-backdrop pointer-events-none absolute inset-0 overflow-hidden ${className}`}
            aria-hidden="true"
        >
            {/* Layer 1 — soft champagne wash, covers full section */}
            <div
                className="absolute inset-0"
                style={{
                    background: [
                        'radial-gradient(ellipse 120% 60% at 50% 0%,   rgba(198,167,110,0.14) 0%, transparent 65%)',
                        'radial-gradient(ellipse 100% 50% at 50% 100%, rgba(198,167,110,0.10) 0%, transparent 60%)',
                    ].join(', '),
                }}
            />

            {/* Layer 2 — fine dot grid */}
            <div
                className="dot-grid absolute inset-0"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(168,140,82,0.28) 0.8px, transparent 0.8px)',
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Layer 3 — floating emblems
                Outer div: position + drift animation (transform lives here)
                Inner div:  size + filter + mobile scale (no transform conflict) */}
            {EMBLEMS.map(({ C, x, y, s, o, d }, i) => (
                <div
                    key={i}
                    className="absolute text-champagne-dark"
                    style={{
                        left: x,
                        top: y,
                        opacity: o,
                        animation: `emblem-drift ${12 + i * 1.8}s ease-in-out ${-d}s infinite`,
                    }}
                >
                    <div
                        className="emblem-item"
                        style={{
                            width: s,
                            height: s,
                            filter: 'drop-shadow(0 2px 6px rgba(198,167,110,0.25))',
                        }}
                    >
                        <C />
                    </div>
                </div>
            ))}

            {/* Layer 4 — two large faint rings */}
            <div
                className="emblem-ring absolute rounded-full border"
                style={{
                    right: '5%',
                    top: '14%',
                    width: 160,
                    height: 160,
                    borderColor: 'rgba(198,167,110,0.16)',
                    borderWidth: 1,
                }}
            />
            <div
                className="emblem-ring absolute rounded-full border"
                style={{
                    left: '8%',
                    bottom: '10%',
                    width: 120,
                    height: 120,
                    borderColor: 'rgba(198,167,110,0.12)',
                    borderWidth: 1,
                }}
            />
        </div>
    );
}
