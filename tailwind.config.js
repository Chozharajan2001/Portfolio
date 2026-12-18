/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050508',
        obsidian: '#0F1117',
        elevated: '#161922',
        ice: '#38BDF8',
        amber: {
          compliance: '#F59E0B',
        },
        emerald: {
          signal: '#10B981',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'ice-glow': '0 0 30px rgba(56, 189, 248, 0.28)',
        'amber-glow': '0 0 28px rgba(245, 158, 11, 0.24)',
      },
    },
  },
  plugins: [],
};
