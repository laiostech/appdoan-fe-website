/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2068A6',
        secondary: '#27AE60',
        'chat-user': '#6BB1EE',
        'purple-gradient-start': '#667eea',
        'purple-gradient-end': '#764ba2',
      },
    },
  },
  plugins: [],
}

