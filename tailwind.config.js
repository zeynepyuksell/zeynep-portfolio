/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F0E0D',      // ana zemin
        coal: '#1A1816',     // ikincil yüzey
        paper: '#F2EBDD',    // not kağıdı / açık metin
        muted: '#8C857B',
        // bilet renkleri — düz, gradyansız
        tomato: '#E2452F',
        fern: '#2F9A55',
        rose: '#E8509B',
        sky: '#3DB3DA',
        sun: '#F4C534',
        grape: '#6A42D6',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
    },
  },
  plugins: [],
}
