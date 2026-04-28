import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/composables/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        bueno: {
          50: '#fdf8ee',
          100: '#f9edce',
          200: '#f2d898',
          300: '#eabd5f',
          400: '#e3a43a',
          500: '#d4861e',
          600: '#ba6616',
          700: '#9a4b15',
          800: '#7d3c18',
          900: '#673217',
          950: '#3b1908',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
