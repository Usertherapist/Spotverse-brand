/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF5E3A',
          shadow: '#D93D1E',
          peach: '#FFF1ED',
          canvas: '#FFF9F7',
          dark: '#1F161A',
          ink: '#2D1B22',
          muted: '#6E555E',
          gradStart: '#FF7A18',
          gradMid: '#FF3D54',
          gradEnd: '#D61F69',
        },
      },
      fontFamily: {
        en: ['"Nunito"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"Nunito"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'tactile': '0 8px 0 #D93D1E',
        'tactile-pressed': '0 2px 0 #D93D1E',
        'tactile-card': '0 8px 0 rgba(255, 94, 58, 0.11)',
        'tactile-rose': '0 8px 0 #A8144F',
        'tactile-rose-pressed': '0 2px 0 #A8144F',
        'tactile-ink': '0 8px 0 #2D1B22',
        'tactile-ink-pressed': '0 2px 0 #2D1B22',
        'tactile-soft': '0 6px 0 rgba(45, 27, 34, 0.08)',
        'sticker': '3px 4px 0 #2D1B22',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(8px) rotate(-3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.035)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8.5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
