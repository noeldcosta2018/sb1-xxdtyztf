/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            fontSize: '1rem',
            h1: {
              fontSize: '2.25rem',
            },
            h2: {
              fontSize: '1.75rem',
            },
            h3: {
              fontSize: '1.5rem',
            },
            p: {
              fontSize: '1rem',
              lineHeight: '1.75',
            },
          },
        },
        lg: {
          css: {
            fontSize: '1.125rem',
            h1: {
              fontSize: '2.5rem',
            },
            h2: {
              fontSize: '2rem',
            },
            h3: {
              fontSize: '1.75rem',
            },
            p: {
              fontSize: '1.125rem',
              lineHeight: '1.75',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};