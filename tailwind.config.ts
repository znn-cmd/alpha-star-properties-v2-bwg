import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
             colors: {
               // ALPHA STAR Color Palette
        primary: '#1e1e1e',        // Black
        secondary: '#d3b98a',      // Gold (buttons)
        accent: '#1BA49A',          // Green
        light: '#f9f9f9',          // Light grey background
        neutral: '#eff1f1',        // Hover block background
        dark: '#1e1e1e',           // Dark text
        subtext: '#777979',        // Subtext color
        gold: {
          DEFAULT: '#d3b98a',
          hover: '#c1a97d',
        },
        green: {
          DEFAULT: '#1BA49A',
          hover: '#0E7B73',
        },
      },
      fontFamily: {
        sans: ['var(--font-forma)', 'system-ui', 'sans-serif'],
        forma: ['var(--font-forma)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #d3b98a 0%, #c1a97d 100%)',
      },
    },
  },
  plugins: [],
}
export default config

