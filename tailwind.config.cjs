const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{astro,html,md,mdx,jsx,tsx,js,ts}'],
  theme: {
    extend: {
      colors: {
        brand: '#2563EB',
        'brand-2': '#22D3EE',
        ink: '#0F172A',
        muted: '#64748B'
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans]
      },
      boxShadow: {
        glow: '0 20px 45px rgba(34, 211, 238, 0.25)'
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #22D3EE 100%)'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
