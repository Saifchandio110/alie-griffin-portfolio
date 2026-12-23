import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#f5f5f5',
        bubblegum: '#941c28',
        lavender: '#a3a3a3',
        orchid: '#5b1018',
        moon: '#ffffff',
        midnight: '#151515',
        void: '#080808',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        script: ['var(--font-script)', 'cursive'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 34px -10px rgba(170, 30, 45, 0.5)',
        soft: '0 10px 40px -18px rgba(0, 0, 0, 0.8)',
      },
    },
  },
  plugins: [],
};
export default config;
