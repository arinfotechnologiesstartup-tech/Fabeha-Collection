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
        saffron: '#F4A024',
        terracotta: '#C8553D',
        mauve: '#A1869E',
        mulberry: '#4A2040',
        cream: '#FAF7F2',
        parchment: '#F2EAD9',
        sand: '#E8D5B0',
        sage: '#8B9E7A',
        'warm-brown': '#2C1810',
        'saffron-light': '#FDF3E0',
        'terracotta-light': '#F9EDE8',
        'mauve-light': '#F2EDF5',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '0.95' }],
        '8xl': ['6rem', { lineHeight: '0.9' }],
        '9xl': ['8rem', { lineHeight: '0.88' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'warm-sm': '2px 2px 8px rgba(74, 32, 64, 0.08)',
        'warm-md': '4px 4px 20px rgba(74, 32, 64, 0.12)',
        'warm-lg': '8px 8px 40px rgba(74, 32, 64, 0.16)',
        'warm-xl': '12px 12px 60px rgba(74, 32, 64, 0.2)',
        'saffron': '0 4px 24px rgba(244, 160, 36, 0.35)',
      },
      backgroundImage: {
        'sunset-gradient': 'linear-gradient(160deg, #FDF3E0 0%, #F9E4B8 25%, #F0D4C8 50%, #E4D8E8 75%, #4A2040 100%)',
        'warm-radial': 'radial-gradient(ellipse at top, #FDF3E0, #F2EAD9)',
      },
    },
  },
  plugins: [],
};