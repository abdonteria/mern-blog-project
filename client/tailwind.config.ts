import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Use 'class' if you prefer toggling dark mode via a class on <html> or <body>
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
