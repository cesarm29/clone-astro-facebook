/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        facebook: {
          blue: '#1877f2',
          bg: '#f0f2f5',
          dark: '#166fe5',
          green: '#42b72a',
          gray: '#65676b',
          light: '#e4e6eb'
        }
      }
    }
  },
  plugins: []
};
