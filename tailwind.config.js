/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        celo: {
          DEFAULT: '#35D07F',
          dark: '#1D7E53',
          light: '#6FECA0',
        },
        gooddollar: {
          DEFAULT: '#00C3FF',
          dark: '#0099CC',
          light: '#66D6FF',
        }
      }
    },
  },
  plugins: [],
}
