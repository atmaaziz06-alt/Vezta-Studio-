import React from 'react';
import { Link } from '@inertiajs/react';

/**
 * MagneticButton — tombol CTA beranimasi halus (shimmer sweep, hover lift,
 * active press) murni GPU CSS tanpa overhead JS.
 */
export default function MagneticButton({
    href,
    target,
    rel,
    onClick,
    className = '',
    children,
}) {
    const baseClass = `btn-animated group inline-flex items-center justify-center rounded-full ${className}`;

    if (href) {
        const isExternal = /^https?:\/\//i.test(href) || target === '_blank';
        if (isExternal) {
            return (
                <a
                    href={href}
                    target={target || '_blank'}
                    rel={rel || 'noopener noreferrer'}
                    onClick={onClick}
                    className={baseClass}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} onClick={onClick} className={baseClass}>
                {children}
            </Link>
        );
    }

    return (
        <button type="button" onClick={onClick} className={baseClass}>
            {children}
        </button>
    );
}
