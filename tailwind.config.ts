import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        obtainment: '#f9b233',
        attack: '#009640',
        defense: '#e31c24',
        transitions: '#fcea35',
        discipline: '#7f7f7f'
      }
    }
  },
  plugins: []
};

export default config;
