/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                paper: 'var(--paper)',
                ink: 'var(--ink)',
                muted: 'var(--muted)',
                rule: 'var(--rule)',
                surface: 'var(--surface)'
            },
            fontFamily: { editorial: ['Georgia', 'serif'] }
        }
    },
    plugins: [require('@tailwindcss/typography'), require('tailwindcss-animated')]
};
