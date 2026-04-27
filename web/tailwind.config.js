/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#ffb7c5',
                accent: '#e11d48',
                dark: '#1a0b12',
            },
            fontFamily: {
                heading: ['Dancing Script', 'cursive'],
                body: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
