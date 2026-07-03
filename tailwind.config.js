/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6',
        surface: '#FFFFFF',
        ink: '#1C1B1A',
        muted: '#6B675F',
        line: '#E4E1DA',
        pine: {
          DEFAULT: '#0F5C52',
          dark: '#0B443C',
          light: '#E4EEEC',
        },
        rust: {
          DEFAULT: '#B3492B',
          light: '#F6E7E1',
        },
        amber: {
          DEFAULT: '#A9791F',
          light: '#F5EDDA',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        sm: '3px',
        DEFAULT: '4px',
      },
    },
  },
  plugins: [],
}
