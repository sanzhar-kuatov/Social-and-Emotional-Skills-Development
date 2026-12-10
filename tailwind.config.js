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
        soft: '0 10px 30px -10px rgba(59,51,85,.25)',
        pop: '0 6px 0 0 rgba(0,0,0,.12)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
    },
  },
  plugins: [],
};
