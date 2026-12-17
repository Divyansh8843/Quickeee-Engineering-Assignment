import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        q: {
          black: '#0A0A0A',
          ink: '#1A1A1A',
          muted: '#666666',
          line: '#E5E7EB',
          soft: '#F5F5F5',
          white: '#FFFFFF',
          accent: '#FDE800',
          'accent-strong': '#F5D800',
          sale: '#E11D48',
          success: '#16A34A',
        },
        // Keep aliases used across components during rebrand
        cream: {
          50: '#FFFFFF',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E5E7EB',
        },
        charcoal: {
          50: '#F5F5F5',
          100: '#EEEEEE',
          200: '#E5E7EB',
          300: '#9CA3AF',
          400: '#666666',
          500: '#3F3F46',
          600: '#27272A',
          700: '#1A1A1A',
          800: '#0A0A0A',
          900: '#000000',
        },
        coral: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FDE800',
          400: '#F5D800',
          500: '#0A0A0A',
          600: '#000000',
          700: '#000000',
          800: '#000000',
          900: '#000000',
        },
        sage: {
          400: '#4ADE80',
          500: '#16A34A',
          600: '#15803D',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3.25rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        'display-lg': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['1.875rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-sm': ['1.375rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        soft: '0 1px 3px rgba(0,0,0,0.06)',
        card: '0 4px 16px rgba(0,0,0,0.08)',
        elevated: '0 12px 40px rgba(0,0,0,0.14)',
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
