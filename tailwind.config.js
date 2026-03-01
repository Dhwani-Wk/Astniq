/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: 'var(--color-brand-blue)',
          yellow: 'var(--color-brand-yellow)',
          green: 'var(--color-brand-green)',
          orange: 'var(--color-brand-orange)',
          red: 'var(--color-brand-red)',
        },
        primary: {
          bg: 'var(--color-bg)',
          text: 'var(--color-text)',
          border: 'var(--color-border)',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neo': '4px 4px 0px var(--color-border)',
        'neo-lg': '8px 8px 0px var(--color-border)',
        'neo-hover': '6px 6px 0px var(--color-border)',
      }
    },
  },
  plugins: [],
}
