import React from 'react';
import Reveal from './Reveal';

/**
 * Koleksi logo asli (brand mark SVG) untuk 26 tools di Skills & Toolkit.
 * Inline SVG: 0 request jaringan eksternal, tajam di layar Retina, tidak pernah error/broken.
 */
function ToolLogo({ name }) {
    switch (name) {
        /* ==================== DESAIN ==================== */
        case 'Canva':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <defs>
                        <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00C4CC" />
                            <stop offset="55%" stopColor="#2B7CE9" />
                            <stop offset="100%" stopColor="#7D2AE8" />
                        </linearGradient>
                    </defs>
                    <rect width="40" height="40" rx="10" fill="url(#canvaGrad)" />
                    <path
                        d="M26.5 23.6c-.9 2-3.4 4.2-6.8 4.2-4.6 0-7.7-3.4-7.7-8.1 0-5.1 3.7-9 8.7-9 2.7 0 4.8 1.2 5.6 2.9.5 1-.1 2.2-1.2 2.2-.8 0-1.2-.5-1.7-1.1-.6-.8-1.5-1.2-2.7-1.2-3 0-5.1 2.5-5.1 6.1 0 3.3 1.9 5.4 4.5 5.4 2.1 0 3.5-1.2 4.3-2.5.5-.8 1.4-1 2-.5.6.4.5 1 .1 1.6z"
                        fill="#FFFFFF"
                    />
                </svg>
            );

        case 'Figma':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#1E1E1E" />
                    <path d="M16 32a4 4 0 0 0 4-4v-4h-4a4 4 0 0 0 0 8z" fill="#0ACF83" />
                    <path d="M12 20a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4z" fill="#A259FF" />
                    <path d="M12 12a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4z" fill="#F24E1E" />
                    <path d="M20 8h4a4 4 0 0 1 0 8h-4V8z" fill="#FF7262" />
                    <circle cx="24" cy="20" r="4" fill="#1ABCFE" />
                </svg>
            );

        case 'Adobe Photoshop':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#001E36" stroke="#31A8FF" strokeWidth="2.2" />
                    <text x="20" y="26" textAnchor="middle" fill="#31A8FF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="16.5" letterSpacing="-0.5">
                        Ps
                    </text>
                </svg>
            );

        case 'Adobe Premiere':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#00005B" stroke="#9999FF" strokeWidth="2.2" />
                    <text x="20" y="26" textAnchor="middle" fill="#9999FF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="16.5" letterSpacing="-0.5">
                        Pr
                    </text>
                </svg>
            );

        case 'Adobe After Effect':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#00005B" stroke="#9999FF" strokeWidth="2.2" />
                    <text x="20" y="26" textAnchor="middle" fill="#9999FF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="16" letterSpacing="-0.5">
                        Ae
                    </text>
                </svg>
            );

        case 'Affinity':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <defs>
                        <linearGradient id="affinityGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#5AC8FA" />
                            <stop offset="50%" stopColor="#2A7FFF" />
                            <stop offset="100%" stopColor="#8E44AD" />
                        </linearGradient>
                    </defs>
                    <rect width="40" height="40" rx="10" fill="#1B2130" />
                    <path d="M20 8L9 29h6.2l2.1-4.2h8.8L28.2 29H31L20 8zm-1.1 12.6l3-6 2.9 6h-5.9z" fill="url(#affinityGrad)" />
                    <path d="M13.5 29l4.2-8.2 3.2 4.6-1.8 3.6h-5.6z" fill="#FFFFFF" opacity="0.25" />
                </svg>
            );

        case 'CapCut':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#111111" />
                    <path
                        d="M10 13.5L22.5 20 10 26.5v-3.8L16.5 20 10 17.3v-3.8zm20 0v3.8L23.5 20l6.5 2.7v3.8L17.5 20 30 13.5z"
                        fill="#FFFFFF"
                    />
                    <rect x="9.5" y="12" width="14" height="3.2" rx="1.6" fill="#FFFFFF" />
                    <rect x="9.5" y="24.8" width="14" height="3.2" rx="1.6" fill="#FFFFFF" />
                </svg>
            );

        /* ==================== PROMPTING AI ==================== */
        case 'ChatGPT':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#10A37F" />
                    <g fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10.5c2.4 0 4.3 1.7 4.6 4l4.1 2.4c2 1.2 2.7 3.7 1.5 5.8-.7 1.2-1.9 2-3.2 2.2v4.7c0 2.3-1.9 4.2-4.2 4.2-1.4 0-2.7-.7-3.5-1.8l-4-2.3c-2-1.2-2.7-3.8-1.5-5.8.7-1.2 1.9-2 3.2-2.2v-4.7c0-2.3 1.9-4.2 4.2-4.2" transform="scale(0.86) translate(3.2, 1.5)" />
                        <polygon points="20,16.4 23.1,18.2 23.1,21.8 20,23.6 16.9,21.8 16.9,18.2" />
                    </g>
                </svg>
            );

        case 'Gemini':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <defs>
                        <linearGradient id="geminiGrad" x1="15%" y1="10%" x2="85%" y2="90%">
                            <stop offset="0%" stopColor="#4285F4" />
                            <stop offset="52%" stopColor="#9B72CB" />
                            <stop offset="100%" stopColor="#D96570" />
                        </linearGradient>
                    </defs>
                    <rect width="40" height="40" rx="10" fill="#F0F4FF" stroke="#DCE5F9" strokeWidth="1" />
                    <path
                        d="M20 7.5C20 14.4 25.6 20 32.5 20C25.6 20 20 25.6 20 32.5C20 25.6 14.4 20 7.5 20C14.4 20 20 14.4 20 7.5Z"
                        fill="url(#geminiGrad)"
                    />
                </svg>
            );

        case 'Google Flow':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#131620" />
                    <path d="M9 24c2.8-6.5 6.8-10 11-10 4.5 0 6.5 5 11 2" fill="none" stroke="#4285F4" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M9 28c3.5-5 7.5-7 11.5-6.5 4 .5 6.5 3.5 10.5 0" fill="none" stroke="#34A853" strokeWidth="2.8" strokeLinecap="round" />
                    <circle cx="29" cy="12" r="3" fill="#FBBC05" />
                    <circle cx="12" cy="13" r="2.2" fill="#EA4335" />
                </svg>
            );

        case 'Claude AI':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#D97757" />
                    <g stroke="#FFF8F3" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="20" y1="9" x2="20" y2="31" />
                        <line x1="9" y1="20" x2="31" y2="20" />
                        <line x1="12.2" y1="12.2" x2="27.8" y2="27.8" />
                        <line x1="27.8" y1="12.2" x2="12.2" y2="27.8" />
                        <line x1="15.5" y1="10.2" x2="24.5" y2="29.8" strokeWidth="1.6" />
                        <line x1="29.8" y1="15.5" x2="10.2" y2="24.5" strokeWidth="1.6" />
                    </g>
                    <circle cx="20" cy="20" r="2.6" fill="#D97757" />
                </svg>
            );

        case 'Notebook LM':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#181C24" />
                    <g fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M9 27a11 11 0 0 1 22 0" stroke="#70A5FF" />
                        <path d="M13 27a7 7 0 0 1 14 0" stroke="#A8C7FA" />
                        <path d="M17 27a3 3 0 0 1 6 0" stroke="#FFFFFF" />
                    </g>
                    <circle cx="20" cy="27" r="1.5" fill="#FFFFFF" />
                </svg>
            );

        /* ==================== PROGRAMMING ==================== */
        case 'HTML':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#FFF1EC" />
                    <path d="M10 8l1.8 20.8L20 32l8.2-3.2L30 8H10z" fill="#E34F26" />
                    <path d="M20 10v20l6.6-2.5L28 10h-8z" fill="#EF652A" />
                    <path d="M14.2 13.5h11.6l-.4 3.2h-7.8l.3 3.1h7.2l-.8 7.5-4.3 1.4-4.3-1.4-.3-3.5h3.1l.2 1.7 1.3.4 1.3-.4.2-2.6h-6.6l-.7-9.4z" fill="#FFFFFF" />
                </svg>
            );

        case 'CSS':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#EDF6FF" />
                    <path d="M10 8l1.8 20.8L20 32l8.2-3.2L30 8H10z" fill="#1572B6" />
                    <path d="M20 10v20l6.6-2.5L28 10h-8z" fill="#33A9DC" />
                    <path d="M14.2 13.5h11.6l-.8 9.2-.4 4.6-4.6 1.4-4.6-1.4-.3-3.5h3.1l.2 1.6 1.6.5 1.6-.5.2-2.7h-6.5l-.3-3h7.1l.3-3.1h-7.7l-.4-3.1z" fill="#FFFFFF" />
                </svg>
            );

        case 'JavaScript':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#F7DF1E" />
                    <text x="27.5" y="31" textAnchor="middle" fill="#111111" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="17" letterSpacing="-0.5">
                        JS
                    </text>
                </svg>
            );

        case 'Laravel':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#FFF0EE" />
                    <g fill="none" stroke="#FF2D20" strokeWidth="1.9" strokeLinejoin="round">
                        <polygon points="10,13 15,10.5 20,13 15,15.5" />
                        <path d="M10 13v11l5 2.8v-11.3M20 13v8l-5 2.8" />
                        <polygon points="24,17 29,14.5 32.5,16.5 27.5,19" />
                        <path d="M24 17v5.5l-9 4.3M32.5 16.5v5.8L20 29.2l-5-2.4M27.5 19v5.8" />
                    </g>
                </svg>
            );

        case 'React.js':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#20232A" />
                    <circle cx="20" cy="20" r="2.4" fill="#61DAFB" />
                    <g fill="none" stroke="#61DAFB" strokeWidth="1.6">
                        <ellipse cx="20" cy="20" rx="11.5" ry="4.5" />
                        <ellipse cx="20" cy="20" rx="11.5" ry="4.5" transform="rotate(60 20 20)" />
                        <ellipse cx="20" cy="20" rx="11.5" ry="4.5" transform="rotate(120 20 20)" />
                    </g>
                </svg>
            );

        case 'Python':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#F2F6FA" />
                    <path d="M19.8 9c-4.5 0-4.2 2-4.2 2v2.8h4.4v.9h-6.1S10 14.3 10 19.8s3.4 5.3 3.4 5.3h2v-2.6s-.1-3.4 3.3-3.4h5.7s3.2.1 3.2-3.1v-5.2S28 9 19.8 9zm-2.3 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" fill="#3776AB" />
                    <path d="M20.2 31c4.5 0 4.2-2 4.2-2v-2.8H20v-.9h6.1s3.9.4 3.9-5.1-3.4-5.3-3.4-5.3h-2v2.6s.1 3.4-3.3 3.4h-5.7s-3.2-.1-3.2 3.1v5.2S12 31 20.2 31zm2.3-1.9a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" fill="#FFD43B" />
                </svg>
            );

        case 'Golang':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#00ADD8" />
                    <path d="M7.5 17.5h4.5M6.5 20.5h4M8.5 23.5h3.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" />
                    <text x="24.5" y="25.5" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontWeight="900" fontStyle="italic" fontSize="14.5">
                        GO
                    </text>
                </svg>
            );

        case 'Tailwind CSS':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#0F172A" />
                    <path
                        d="M20 12.5c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1.1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1.1-2.7-1.9-1.4-1.4-3-3-6.4-3zM13 20.9c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1.1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1.1-2.7-1.9-1.4-1.4-3-3-6.4-3z"
                        fill="#38BDF8"
                    />
                </svg>
            );

        /* ==================== OFFICE ==================== */
        case 'Google Meet':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                    <path d="M9 15.5l5.5-5.5h8.5v5.5H14.5v9H9v-9z" fill="#EA4335" />
                    <path d="M14.5 10H23a2.5 2.5 0 0 1 2.5 2.5V16h-11v-6z" fill="#FFBA00" />
                    <path d="M9 24.5h5.5V30h-3A2.5 2.5 0 0 1 9 27.5v-3z" fill="#0066DA" />
                    <path d="M14.5 24.5h11V27.5A2.5 2.5 0 0 1 23 30h-8.5v-5.5z" fill="#00AC47" />
                    <path d="M25.5 16l6.5-4.8v17.6L25.5 24v-8z" fill="#00832D" />
                    <rect x="14.5" y="15.5" width="11" height="9" fill="#00AC47" />
                </svg>
            );

        case 'Google Docs':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#EDF4FF" />
                    <path d="M12 8h11l6 6v16a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#4285F4" />
                    <path d="M23 8v6h6l-6-6z" fill="#A1C2FA" />
                    <path d="M14 19h12M14 23h12M14 27h8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                </svg>
            );

        case 'Google Spreadsheet':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#EBF8F1" />
                    <path d="M12 8h11l6 6v16a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#0F9D58" />
                    <path d="M23 8v6h6l-6-6z" fill="#87CEAC" />
                    <rect x="14" y="18" width="12" height="9" rx="1" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
                    <path d="M14 22.5h12M19.5 18v9" stroke="#FFFFFF" strokeWidth="1.6" />
                </svg>
            );

        case 'Zoom':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#2D8CFF" />
                    <rect x="8.5" y="13.5" width="15.5" height="13" rx="3" fill="#FFFFFF" />
                    <path d="M25.2 17.5l6.3-4v13l-6.3-4v-5z" fill="#FFFFFF" />
                </svg>
            );

        case 'Notion':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#FFFFFF" stroke="#E2E0D8" strokeWidth="1.2" />
                    <path d="M11 11.5l14.5-1.2 4.5 3.3v15.4l-14.5 1.2-4.5-3.5V11.5z" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinejoin="round" />
                    <path d="M16.5 25.5V15.8l7.5 9.2v-9.5" fill="none" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            );

        case 'Google Drive':
            return (
                <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <rect width="40" height="40" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                    <path d="M15.8 9.5h8.4l8.3 14.3-4.2 6.7H20l4.2-6.7-8.4-14.3z" fill="#FFBA00" />
                    <path d="M15.8 9.5L7.5 23.8l4.2 6.7L20 16.2l-4.2-6.7z" fill="#00AC47" />
                    <path d="M11.7 30.5h16.6l4.2-6.7H15.9l-4.2 6.7z" fill="#0066DA" />
                    <path d="M24.2 23.8l4.1 6.7 4.2-6.7h-8.3z" fill="#EA4335" />
                </svg>
            );

        default:
            return (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-sm font-bold text-champagne">
                    {name.charAt(0).toUpperCase()}
                </span>
            );
    }
}

const SKILL_GROUPS = [
    {
        icon: '🎨',
        title: 'Desain & Video',
        desc: 'Visual, branding & editing profesional',
        tools: [
            { name: 'Canva', desc: 'Desain cepat & template modern' },
            { name: 'Figma', desc: 'Desain tampilan website & aplikasi' },
            { name: 'Adobe Photoshop', desc: 'Edit & manipulasi foto produk' },
            { name: 'Adobe Premiere', desc: 'Edit & color grading video' },
            { name: 'Adobe After Effect', desc: 'Animasi & efek visual video' },
            { name: 'Affinity', desc: 'Desain vektor & grafis tajam' },
            { name: 'CapCut', desc: 'Edit Reels, TikTok & subtitle' },
        ],
    },
    {
        icon: '⚡',
        title: 'Teknologi AI',
        desc: 'Mempercepat riset & kreativitas',
        tools: [
            { name: 'ChatGPT', desc: 'Ide konten, naskah & riset' },
            { name: 'Gemini', desc: 'Asisten AI serba bisa' },
            { name: 'Google Flow', desc: 'Pembuatan visual & video AI' },
            { name: 'Claude AI', desc: 'Penulisan & analisis terstruktur' },
            { name: 'Notebook LM', desc: 'Riset & rangkuman dokumen' },
        ],
    },
    {
        icon: '💻',
        title: 'Website & Sistem',
        desc: 'Pembuatan web cepat & responsif',
        tools: [
            { name: 'HTML', desc: 'Struktur halaman web' },
            { name: 'CSS', desc: 'Tampilan & tata letak rapi' },
            { name: 'JavaScript', desc: 'Fitur interaktif website' },
            { name: 'Laravel', desc: 'Sistem back-end & database' },
            { name: 'React.js', desc: 'Antarmuka modern & cepat' },
            { name: 'Python', desc: 'Otomasi & pengolahan data' },
            { name: 'Golang', desc: 'Layanan server berkinerja tinggi' },
            { name: 'Tailwind CSS', desc: 'Desain responsif HP & laptop' },
        ],
    },
    {
        icon: '📄',
        title: 'Dokumen & Diskusi',
        desc: 'Koordinasi rapi & serah terima mudah',
        tools: [
            { name: 'Google Meet', desc: 'Diskusi online bila perlu' },
            { name: 'Google Docs', desc: 'Penyusunan dokumen & makalah' },
            { name: 'Google Spreadsheet', desc: 'Pengolahan data & tabel' },
            { name: 'Zoom', desc: 'Presentasi & konsultasi proyek' },
            { name: 'Notion', desc: 'Pencatatan progres & rencana' },
            { name: 'Google Drive', desc: 'Pengiriman file hasil aman' },
        ],
    },
];

function SkillCard({ group, index }) {
    return (
        <Reveal delay={index * 35}>
            <div className="skill-card card-interactive group relative flex h-full flex-col overflow-hidden rounded-2xl border border-champagne/30 bg-ivory p-5 shadow-sm hover:border-champagne/70 hover:shadow-[0_18px_40px_-16px_rgba(198,167,110,0.38)] sm:p-6">
                <div className="skill-sheen pointer-events-none absolute inset-0" aria-hidden="true" />

                <div className="relative z-10 mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 text-base">
                        {group.icon}
                    </span>
                    <span className="font-mono text-xs font-semibold text-champagne-dark/75">
                        0{index + 1}
                    </span>
                    <span className="ml-auto rounded-full border border-charcoal/10 bg-ivory-dark/50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal/65">
                        {group.tools.length} tools
                    </span>
                </div>

                <h3 className="relative z-10 mb-1 font-display text-xl font-bold text-navy sm:text-2xl">
                    {group.title}
                </h3>
                <p className="relative z-10 mb-4 text-xs text-charcoal/70 sm:text-sm">
                    {group.desc}
                </p>

                <ul className="relative z-10 flex flex-col gap-1.5">
                    {group.tools.map((tool) => (
                        <li
                            key={tool.name}
                            className="group/tool flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-navy/[0.05]"
                        >
                            <span className="transition-transform duration-200 ease-out group-hover/tool:scale-110 group-hover/tool:-rotate-3">
                                <ToolLogo name={tool.name} />
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-navy">
                                    {tool.name}
                                </p>
                                <p className="truncate text-xs text-charcoal/65">{tool.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Reveal>
    );
}

export default function SkillsSection() {
    return (
        <section className="py-14 sm:py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                    <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne-dark">
                                Standar Pengerjaan
                            </p>
                            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
                                Aplikasi &amp; Software yang Kami Gunakan
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
                            Semua pesanan dikerjakan memakai aplikasi standar industri supaya
                            hasilnya rapi, jernih, dan siap pakai.
                        </p>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {SKILL_GROUPS.map((group, i) => (
                        <SkillCard key={group.title} group={group} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
