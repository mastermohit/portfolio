import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        jetbrains: ['var(--font-jetbrains)', 'monospace'],
        grotesk: ['var(--font-grotesk)', 'sans-serif'],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        bootPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.4' },
          '50%': { transform: 'scale(1.3)', opacity: '1' },
        },
      },
      animation: {
        blink: 'blink 1s infinite',
        'boot-pulse': 'bootPulse 1.2s infinite',
      },
    },
  },
  plugins: [],
}

export default config
