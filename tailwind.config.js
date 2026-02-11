/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: '#FFF5F7',
          100: '#FFE5E5',
          200: '#FFCCCC',
          300: '#FFB3B3',
          400: '#FF9999',
          500: '#FFB6C1',
          600: '#FF8BA3',
          700: '#FF6085',
          800: '#FF3567',
          900: '#FF0A49',
        },
        lavender: {
          50: '#F9F7FF',
          100: '#E6E6FA',
          200: '#D4D4F5',
          300: '#C2C2F0',
          400: '#B0B0EB',
          500: '#9E9EE6',
          600: '#8C8CE1',
          700: '#7A7ADC',
          800: '#6868D7',
          900: '#5656D2',
        },
        cream: {
          50: '#FFFEF9',
          100: '#FFF8DC',
          200: '#FFF2BF',
          300: '#FFECA2',
          400: '#FFE685',
          500: '#FFE068',
          600: '#FFDA4B',
          700: '#FFD42E',
          800: '#FFCE11',
          900: '#F3C300',
        },
        beige: {
          50: '#FDFDF8',
          100: '#F5F5DC',
          200: '#EDEDC0',
          300: '#E5E5A4',
          400: '#DDDD88',
          500: '#D5D56C',
          600: '#CDCD50',
          700: '#C5C534',
          800: '#BDBD18',
          900: '#A5A500',
        }
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'serif'],
        'body': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
