/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'MAK'", "Georgia", "serif"],
        sans: ["'Montserrat'", "sans-serif"],
      },
      colors: {
        brand: {
          pink: "#f5e6e6",
          burgundy: "#8b1538",
          dark: "#222222",
          muted: "#666666",
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0, 0, 0, 0.03)",
      },
      // Додаємо власні анімації
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
      }
    },
  },
  plugins: [],
};