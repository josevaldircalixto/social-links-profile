export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        card: "#1f1f1f",
        bg: "#141414",
        accent: "#c4f82a",
        textMuted: "#d9d9d9",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: { card: "0 10px 24px rgba(0,0,0,.35)" },
    },
  },
  plugins: [],
}

