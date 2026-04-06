import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        primary: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Syne', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        accent: '#c8f04d',
        muted: '#6b6b6b',
        border: '#1e1e1e',
        light: '#f0ede6',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config;
