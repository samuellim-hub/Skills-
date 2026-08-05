/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zest: {
          DEFAULT: '#FBC302',
          50: '#FFFCF0',
          100: '#FFF6D6',
          200: '#FDE9A3',
          300: '#FCD95C',
          400: '#FBCD24',
          500: '#FBC302',
          600: '#D9A500',
          700: '#A87F00',
          /** Large full-bleed fills — lighter and more lemon than the pack yellow,
           *  which goes muddy at banner scale. */
          banner: '#F6D82B',
          bannerDeep: '#F2CE12',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          600: '#4A4A4E',
          500: '#6E6E73',
          400: '#86868B',
        },
        canvas: '#F5F6F8',
        hair: '#E5E5E7',
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        shell: '1220px',
      },
      transitionTimingFunction: {
        zest: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
