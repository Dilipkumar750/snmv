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
          DEFAULT: '#22297A',
          deep: '#111647',
          mid: '#1B2268',
          bright: '#303B9E',
          soft: '#EEF1FA',
        },
        crimson: {
          DEFAULT: '#D91B22',
          deep: '#AE1319',
          bright: '#EF333A',
          soft: '#FDF0F1',
        },
        gold: {
          DEFAULT: '#C7A258',
          deep: '#A5823B',
          light: '#E7CA88',
          pale: '#FBF6EA',
        },
        canvas: {
          DEFAULT: '#FFFFFF',
          mist: '#F3F6FC',
          deep: '#E8EDF8',
        },
        ink: {
          DEFAULT: '#141A33',
          muted: '#48506A',
          subtle: '#6A728A',
        },
        line: {
          DEFAULT: '#E1E6F2',
        },
      },
      fontFamily: {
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
