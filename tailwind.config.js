/** @type {import('tailwindcss').Config} */
export default {  
  theme: {    
    extend: {
      screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      tablet: "900px",
      lg: "1024px",
      xl: "1280px",
      desktop: "1400px",
      "2xl": "1536px"
    },
      fontFamily: {
        shabnam: ["var(--font-shabnam)", "sans-serif"],
      },
      colors : {
          techno: "rgb(34,60,120)",
          soft: "#e0e7ff",
      }
    },
  },
  plugins: [],
};

