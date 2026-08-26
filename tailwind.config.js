/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lily: {
          pink: "#FFD4D4",
          "pink-light": "#FFF0F0",
          "pink-dark": "#F2ABAB",
          cream: "#FFFFE8",
          "cream-light": "#FFFFF5",
          "light-green": "#CDE990",
          "light-green-hover": "#BEE078",
          "natural-green": "#AACB73",
          "natural-green-dark": "#8DAF53",
          charcoal: "#2C3327",
          "charcoal-dark": "#1E241A",
          muted: "#6B7563",
          border: "#EAECE4",
          surface: "#FFFFFF",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(44, 51, 39, 0.05)',
        'card': '0 8px 30px -4px rgba(44, 51, 39, 0.08)',
        'elevated': '0 20px 40px -8px rgba(44, 51, 39, 0.12)',
        'drawer': '-10px 0 30px -5px rgba(44, 51, 39, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in-right': 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
