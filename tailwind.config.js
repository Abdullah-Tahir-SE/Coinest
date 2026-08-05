/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#1E4841',
        'primary-light': '#BBF49C',
        'bg-main': '#ECF4E9',
        'card-bg': '#FFFFFF',
        'text-main': '#1C1C1C',
        'text-muted': '#8E8E8E',
        'border-light': '#F0F0F0',
        'danger': '#FF6A6A',
        'danger-light': '#FFF0F0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
