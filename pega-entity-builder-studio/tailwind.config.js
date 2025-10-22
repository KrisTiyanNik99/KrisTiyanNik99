/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b1220',
        foreground: '#e6e8ef',
        muted: '#101727',
        primary: {
          DEFAULT: '#4f46e5',
          foreground: '#ffffff'
        },
        accent: {
          DEFAULT: '#1f2937',
          foreground: '#e5e7eb'
        },
        border: '#1b2232',
      },
      boxShadow: {
        card: '0 2px 10px rgba(0,0,0,0.35)'
      },
      borderRadius: {
        xl: '14px'
      }
    },
  },
  plugins: [],
}
