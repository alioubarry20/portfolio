/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#070B14',
          900: '#0B1120',
          850: '#0F172A',
          800: '#131C31',
          700: '#1E293B',
        },
      },
      backgroundImage: {
        'tech-grid':
          'linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'tech-grid': '48px 48px',
      },
    },
  },
  plugins: [],
};
