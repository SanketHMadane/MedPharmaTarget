/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pharma: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc7fb',
          400: '#36a9f7',
          500: '#0c8de7',
          600: '#026fc5',
          700: '#0358a0',
          800: '#074b83',
          900: '#0c3f6e',
          950: '#082849',
        },
        slateDark: {
          900: '#0B0F17',
          800: '#111827',
          700: '#1F2937',
          600: '#374151',
        },
        emeraldGlow: '#10b981',
        cyanGlow: '#06b6d4',
        violetGlow: '#8b5cf6',
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        glow: '0 0 20px rgba(12, 141, 231, 0.35)',
        glowGreen: '0 0 20px rgba(16, 185, 129, 0.35)',
        glowViolet: '0 0 20px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};
