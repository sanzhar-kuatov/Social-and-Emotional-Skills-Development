/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Nunito', 'system-ui', 'sans-serif'] },
      colors: {
        cream: '#FFF9EE',
        ink: '#3B3355',
        mint: { 100: '#E3F8EC', 300: '#9BE3B8', 500: '#3FBF7F', 700: '#23885A' },
        sky: { 100: '#E4F3FF', 300: '#9ED3FF', 500: '#4AA8F0', 700: '#2373B8' },
        peach: { 100: '#FFEDE3', 300: '#FFC2A1', 500: '#FF8F5A' },
        lilac: { 100: '#F1EAFF', 300: '#CDB8FF', 500: '#8E6BF0', 700: '#5D3FBF' },
        sun: { 100: '#FFF6D6', 300: '#FFE17A', 500: '#FFC21A' },
        rose: { 100: '#FFE8F0', 300: '#FFB3CC', 500: '#F46A9A' },
      },
      boxShadow: {
        // floating panels and pills
        soft: '0 1px 2px rgba(59,51,85,.10), 0 6px 14px -4px rgba(59,51,85,.20), 0 18px 34px -14px rgba(59,51,85,.32)',
        // square picture cards: a raised bottom edge + soft drop shadow
        card: 'inset 0 -3px 0 rgba(59,51,85,.06), 0 6px 0 0 rgba(59,51,85,.10), 0 1px 3px rgba(59,51,85,.12), 0 16px 28px -10px rgba(59,51,85,.40)',
        // small badges and labels
        pop: '0 4px 0 0 rgba(0,0,0,.16), 0 8px 14px -6px rgba(0,0,0,.30)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
    },
  },
  plugins: [],
};
