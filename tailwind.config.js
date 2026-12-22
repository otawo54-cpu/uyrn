/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F4F6FA',
          100: '#E6EAF2',
          200: '#C9D2E2',
          300: '#A3B2CC',
          400: '#6E83A6',
          500: '#455C80',
          600: '#2B4164',
          700: '#1B2E4D',
          800: '#0F1F3A',
          900: '#0A1628',
          950: '#060E1B',
        },
        gold: {
          50: '#FEF9E7',
          100: '#FDF0C3',
          200: '#FAE38A',
          300: '#F6D35A',
          400: '#F2C94C',
          500: '#E0B12F',
          600: '#B88A18',
          700: '#8C6612',
        },
        cream: '#F8F7F4',
        line: '#E5E7EB',
        pending: {
          bg: '#FEF3C7',
          fg: '#B45309',
        },
        approved: {
          bg: '#D1FAE5',
          fg: '#065F46',
        },
        rejected: {
          bg: '#FEE2E2',
          fg: '#991B1B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 31, 58, 0.04), 0 8px 24px -12px rgba(15, 31, 58, 0.12)',
        lift: '0 2px 4px rgba(15, 31, 58, 0.05), 0 18px 40px -18px rgba(15, 31, 58, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}
