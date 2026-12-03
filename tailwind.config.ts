import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF8',
          100: '#FDF6EC',
          200: '#F7EBDC',
          300: '#EFDFCB',
        },
        navy: {
          700: '#24466B',
          800: '#1B3554',
          900: '#16324F',
          950: '#0F2340',
        },
        brand: {
          300: '#FFB08A',
          400: '#FF8A5C',
          500: '#FF6B2C',
          600: '#F04E1B',
          700: '#D63F12',
        },
        leaf: {
          300: '#9BE27A',
          400: '#6FD15D',
          500: '#58B368',
          600: '#3F9B52',
          700: '#2F7D40',
        },
        sun: '#FFC53D',
      },
      fontFamily: {
        sans: ['Nunito', 'ui-rounded', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(22, 50, 79, 0.10)',
        card: '0 2px 0 0 rgba(22,50,79,0.08), 0 12px 32px rgba(22,50,79,0.12)',
        button: '0 4px 0 0 rgba(0,0,0,0.18)',
        'button-brand': '0 4px 0 0 #D63F12',
        'button-leaf': '0 4px 0 0 #2F7D40',
        'button-navy': '0 4px 0 0 #0F2340',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pop: { '0%': { transform: 'scale(0.6)', opacity: '0' }, '70%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(24px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(255,107,44,0.45)' }, '50%': { boxShadow: '0 0 0 12px rgba(255,107,44,0)' } },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        pop: 'pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'slide-up': 'slideUp 0.5s ease-out both',
        wiggle: 'wiggle 1.6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-ring': 'pulseRing 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
