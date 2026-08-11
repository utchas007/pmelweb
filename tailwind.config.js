/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0f172a',
        tide: '#0f766e',
        ember: '#c2410c',
        mist: '#eef4ff',
      },
      boxShadow: {
        glow: '0 24px 60px rgba(15, 23, 42, 0.12)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top left, rgba(99, 102, 241, 0.22), transparent 36%), radial-gradient(circle at top right, rgba(20, 184, 166, 0.18), transparent 32%), linear-gradient(145deg, rgba(255,255,255,0.95), rgba(241,245,249,0.98))',
      },
    },
  },
  plugins: [],
};
