/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
    fontFamily:{
      josefin:['Josefin Sans'],
      k2d:['K2D'],
    }
  },
  plugins: [require('@tailwindcss/forms'),require('@tailwindcss/aspect-ratio'),],
};
