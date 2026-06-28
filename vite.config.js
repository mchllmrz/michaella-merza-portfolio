/** @type {import('tailwindcss').Config} */
export default {
 content: ['./index.html', './src/**/*.{js,jsx}'],
 theme: {
 extend: {
 colors: {
 cream: '#f5f0e8',
 parchment: '#ede6d8',
 paper: '#faf7f2',
 tan: '#c9bba6',
 ink: '#1e1812',
 seal: '#7a3c2e',
 gold: '#b89a5a',
 brown: {
 DEFAULT: '#2e2419',
 mid: '#5c4a38',
 light: '#8a7a68',
 muted: '#b8a896',
 },
 },
 fontFamily: {
 display: ['"Playfair Display"', 'serif'],
 body: ['"Cormorant Garamond"', 'serif'],
 },
 },
 },
 plugins: [],
}