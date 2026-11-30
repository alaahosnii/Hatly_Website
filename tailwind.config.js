/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          DEFAULT: '#4141DA',
          deep: '#2E2EB0',
          soft: '#ECECFC',
        },
        ink: {
          DEFAULT: '#15153A',
          muted: '#55577A',
        },
        paper: '#F4F5FB',
        line: '#DFE1F0',
        amber: {
          DEFAULT: '#F2A93B',
          soft: '#FDF1DC',
        },
      },
      fontFamily: {
        glancyr: ['Glancyr', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
};
