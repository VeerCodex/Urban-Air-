/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Times New Roman"', 'Times', 'Baskerville', 'serif'],
        serif: ['"Times New Roman"', 'Times', 'Baskerville', 'serif'],
      },
      colors: {
        forest: {
          50: '#F2F7F4',
          100: '#E1EFE7',
          200: '#C2DFD0',
          300: '#94C6AB',
          400: '#5EA781',
          500: '#2E8B57', // Sea Green / Forest base
          600: '#1E6B43',
          700: '#175334',
          800: '#13422A',
          900: '#0E2E1D',
          950: '#07180F',
        },
        navy: {
          50: '#F3F6FA',
          100: '#E3EAF4',
          200: '#C5D4E8',
          300: '#9BB8D9',
          400: '#6491C2',
          500: '#3D6FA6',
          600: '#275287',
          700: '#1E3E67',
          800: '#142945',
          900: '#0B1728',
          950: '#050C16',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAF8',
          muted: '#F1F4F2',
          border: '#E2E8E4',
        },
        aqi: {
          good: '#1E7E34',
          moderate: '#B58900',
          sensitive: '#C86800',
          unhealthy: '#C92A2A',
          veryUnhealthy: '#6A1B9A',
          hazardous: '#4A154B',
        },
      },
    },
  },
  plugins: [],
};

