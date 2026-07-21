export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        argile: '#60a5fa',
        mousse: '#f8fafc',
        background: '#07142d',
        surface: '#0f2a55'
      },
      boxShadow: {
        glow: '0 20px 60px rgba(96, 165, 250, 0.25)'
      }
    }
  },
  plugins: []
};
