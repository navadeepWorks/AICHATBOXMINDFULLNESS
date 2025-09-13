/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neutral-50': '#f9fafb',
        'neutral-100': '#f3f4f6',
        'neutral-200': '#e5e7eb',
        'neutral-500': '#6b7280',
        'neutral-600': '#4b5563',
        'neutral-900': '#111827',
        'blue-600': '#2563eb',
        'blue-700': '#1d4ed8',
        'green-50': '#ecfdf5',
        'green-100': '#d1fae5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
