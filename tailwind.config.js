/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#090B10",
        "bg-secondary": "#11151D",
        surface: "#171D27",
        "text-primary": "#F4F5F7",
        "text-secondary": "#929BAA",
        "electric-blue": "#2457FF",
        "soft-blue": "#7894FF",
        border: "#293140",
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
