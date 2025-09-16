// tailwind.config.js
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        brand: {
          50: "#f4f7ff",
          100:"#e8eeff",
          500:"#3558ff",   // primary
          600:"#2846d1",
          900:"#0b132b"    // ink
        }
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
      boxShadow: {
        soft: "0 2px 10px rgba(0,0,0,.06)",
        elevated: "0 8px 24px rgba(0,0,0,.12)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")]
}
