import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './airbed/src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'mondrian-red':    '#D32F2F',
        'mondrian-blue':   '#1565C0',
        'mondrian-yellow': '#FDD835',
        'mondrian-white':  '#FAFAFA',
        'mondrian-black':  '#111111',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['Anton', 'sans-serif'],
        body:    ['"IBM Plex Mono"', 'monospace'],
      },
      borderWidth: {
        '6': '6px',
      },
    },
  },
}

export default config;