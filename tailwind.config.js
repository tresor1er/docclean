/** @type {import('tailwindcss').Config} */
const c = (v) => `rgb(var(${v}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('--bg'),
        surface: c('--surface'),
        elevated: c('--elevated'),
        line: c('--line'),
        fg: c('--fg'),
        muted: c('--muted'),
        accent: c('--accent'),
        electric: c('--electric'),
        onaccent: c('--on-accent'),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Polices des documents (proches de Helvetica / Times utilisées dans le PDF)
        doc: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        docserif: ['Times New Roman', 'Times', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px -12px rgb(var(--accent) / 0.55)',
      },
    },
  },
  plugins: [],
};
