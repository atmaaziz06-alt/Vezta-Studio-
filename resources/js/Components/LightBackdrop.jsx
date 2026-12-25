import React from 'react';

/* LightBackdrop — tekstur visual ringan tanpa animasi/drop-shadow berat
   supaya halaman tetap cepat dan mulus di HP, tablet, maupun laptop. */
export default function LightBackdrop({ className = '' }) {
    return (
        <div
            className={`light-backdrop pointer-events-none absolute inset-0 overflow-hidden ${className}`}
            aria-hidden="true"
        >
            <div
                className="absolute inset-0"
                style={{
                    background: [
                        'radial-gradient(ellipse 120% 60% at 50% 0%, rgba(198,167,110,0.12) 0%, transparent 65%)',
                        'radial-gradient(ellipse 100% 50% at 50% 100%, rgba(198,167,110,0.08) 0%, transparent 60%)',
                    ].join(', '),
                }}
            />
            <div
                className="dot-grid absolute inset-0 opacity-70"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(168,140,82,0.22) 0.8px, transparent 0.8px)',
                    backgroundSize: '24px 24px',
                }}
            />
        </div>
    );
}
