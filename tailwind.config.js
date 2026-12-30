/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1E246E',
          deep: '#101442',
          mid: '#171C59',
          bright: '#2B3391',
          soft: '#F1F3FA',
        },
        crimson: {
          DEFAULT: '#C91820',
          deep: '#9F1118',
          bright: '#DF2931',
          soft: '#FCF2F2',
        },
        gold: {
          DEFAULT: '#B89346',
          deep: '#8F6E2B',
          light: '#DFC17F',
          pale: '#F9F5EB',
        },
        canvas: {
          DEFAULT: '#ECEFF3',
          mist: '#F3F5F8',
          deep: '#E2E6ED',
          card: '#FFFFFF',
          warm: '#EFECE6',
        },
        ink: {
          DEFAULT: '#121629',
          muted: '#42495E',
          subtle: '#60687F',
        },
        line: {
          DEFAULT: '#D5DAE4',
          strong: '#BEC5D4',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
