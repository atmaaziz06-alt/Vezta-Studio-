import '../css/app.css';

import React from 'react';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    title: (title) => `${title} - Vezta Studio`,
    resolve: (name) => {
        const page = import.meta.glob('./Pages/**/*.jsx', { eager: true });
        return page[`./Pages/${name}.jsx`].default;
    },
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
});
