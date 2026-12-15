export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cc: {
          canvas: 'var(--cc-canvas)',
          surface: 'var(--cc-surface)',
          'surface-subtle': 'var(--cc-surface-subtle)',
          ink: 'var(--cc-ink)',
          muted: 'var(--cc-ink-muted)',
          line: 'var(--cc-line)',
          'line-strong': 'var(--cc-line-strong)',
          primary: 'var(--cc-primary)',
          'primary-hover': 'var(--cc-primary-hover)',
          'primary-soft': 'var(--cc-primary-soft)',
          success: 'var(--cc-success)',
          warning: 'var(--cc-warning)',
          'warning-soft': 'var(--cc-warning-soft)',
          danger: 'var(--cc-danger)',
          'danger-soft': 'var(--cc-danger-soft)',
          info: 'var(--cc-info)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Segoe UI', 'sans-serif'],
        display: ['Manrope', 'DM Sans', 'sans-serif'],
      },
      borderRadius: {
        control: 'var(--cc-radius-control)',
        panel: 'var(--cc-radius-panel)',
        badge: 'var(--cc-radius-badge)',
      },
    },
  },
  plugins: [],
}
