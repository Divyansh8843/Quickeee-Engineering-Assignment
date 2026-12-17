import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F8F4EC',
          200: '#F0E8D8',
          300: '#E4D7C0',
        },
        charcoal: {
          50: '#F4F3F2',
          100: '#E8E6E3',
          200: '#C9C5BF',
          300: '#9B958C',
          400: '#6B655C',
          500: '#3D3830',
          600: '#2A2620',
          700: '#1A1714',
          800: '#12100E',
          900: '#0A0908',
        },
        coral: {
          50: '#FFF5F1',
          100: '#FFE6DC',
          200: '#FFCBB8',
          300: '#FFA588',
          400: '#F07A52',
          500: '#E05A2B',
          600: '#C4451A',
          700: '#A33816',
          800: '#862F16',
          900: '#6F2A16',
        },
        sage: {
          400: '#8BA888',
          500: '#6B8F68',
          600: '#557554',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['2.75rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'display-sm': ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(26, 23, 20, 0.06)',
        card: '0 4px 24px rgba(26, 23, 20, 0.08)',
        elevated: '0 12px 40px rgba(26, 23, 20, 0.12)',
      },
      borderRadius: {
        soft: '0.5rem',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [forms],
}
