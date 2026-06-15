/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Bootstrap already ships a CSS reset (Reboot). Disabling Tailwind's preflight
  // prevents the two base layers from fighting, so Bootstrap components and
  // Tailwind utility classes can be used together cleanly.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6d28d9',
          dark: '#5b21b6',
          light: '#8b5cf6',
        },
      },
    },
  },
  plugins: [],
}
