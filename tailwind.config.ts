import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F7F4',
        surface: '#ECEEE9',
        forest: {
          DEFAULT: '#11221C',
          soft: '#1B332A'
        },
        slate: '#4D5E57',
        hairline: '#D7DCD5',
        cobalt: {
          DEFAULT: '#23476B',
          deep: '#193552'
        },
        malachite: '#1B6B50'
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      }
    }
  },
  plugins: []
};

export default config;
