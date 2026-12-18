/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#060711',
        obsidian: '#0D1120',
        elevated: '#141B30',
        cyan: {
          electric: '#22D3EE',
        },
        violet: {
          aurora: '#A78BFA',
        },
        amber: {
          compliance: '#FBBF24',
        },
        emerald: {
          signal: '#34D399',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glass: '0 12px 40px rgba(2, 6, 23, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'cyan-glow': '0 0 32px rgba(34, 211, 238, 0.32)',
        'violet-glow': '0 0 34px rgba(167, 139, 250, 0.3)',
        'amber-glow': '0 0 30px rgba(251, 191, 36, 0.28)',
      },
    },
  },
  plugins: [],
};
