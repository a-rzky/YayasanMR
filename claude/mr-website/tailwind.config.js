/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2ff',
          100: '#dde6fd',
          200: '#b5c5f9',
          300: '#7d99f3',
          400: '#4a6ceb',
          500: '#2448d6',
          DEFAULT: '#0B1F4A',
          700: '#0d1e47',
          800: '#091638',
          900: '#060e24',
        },
        gold: {
          50:  '#fff9eb',
          100: '#ffefc7',
          200: '#ffd97a',
          300: '#ffbe2e',
          DEFAULT: '#C9921A',
          500: '#b07710',
          600: '#8d5c09',
          light: '#F0B429',
        },
        cream: '#FAF7F0',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease both',
        'fade-in':    'fadeIn 0.5s ease both',
        'float':      'float 6s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
        'spin-slow':  'spin 20s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backgroundImage: {
        'gold-gradient':  'linear-gradient(135deg, #C9921A, #F0B429)',
        'navy-gradient':  'linear-gradient(160deg, #0B1F4A 0%, #132A60 60%, #1a3a7a 100%)',
        'mesh-pattern':   "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'hex-pattern':    "url(\"data:image/svg+xml,%3Csvg width='80' height='92' viewBox='0 0 80 92' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L80 23v46L40 92 0 69V23z' fill='none' stroke='%23C9921A' stroke-opacity='0.06' stroke-width='1'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'gold-glow':  '0 0 40px rgba(201,146,26,0.25), 0 4px 20px rgba(201,146,26,0.15)',
        'card':       '0 4px 24px rgba(11,31,74,0.08)',
        'card-hover': '0 12px 40px rgba(11,31,74,0.14)',
      }
    },
  },
  plugins: [],
}
