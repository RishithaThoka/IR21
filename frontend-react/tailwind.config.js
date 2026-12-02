/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glacier: {
          primary: '#A7D8F0',
          deep: '#398FC2',
          telecom: '#1769AA',
          ice: '#EFF8FC',
          surface: '#E4F2F9',
          border: '#DCEAF2',
          text: '#142D43',
          muted: '#63798B',
          success: '#20A779',
          warning: '#E8A33B',
          critical: '#D9535D',
          cyan: '#43C6DB',
          // Dark Mode equivalents
          darkBg: '#0B131E',
          darkSurface: '#111C2B',
          darkElevated: '#172437',
          darkBorder: '#1F334A',
          darkText: '#F0F6FA',
          darkMuted: '#8EA4B8',
          darkTelecom: '#2684CF',
        },
        brand: {
          50: '#EFF8FC',
          100: '#E4F2F9',
          200: '#A7D8F0',
          300: '#7CC8FC',
          400: '#398FC2',
          500: '#1769AA',
          600: '#135A94',
          700: '#0F4876',
          800: '#0C385C',
          900: '#142D43',
          950: '#0B131E',
        },
        accent: {
          cyan: '#43C6DB',
          emerald: '#20A779',
          amber: '#E8A33B',
          rose: '#D9535D',
          purple: '#398FC2',
        },
        dark: {
          bg: '#0B131E',
          card: '#111C2B',
          border: '#1F334A',
          hover: '#172437',
          subtle: '#0F1A28',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(20, 45, 67, 0.05), 0 4px 12px rgba(20, 45, 67, 0.03)',
        'card-hover': '0 4px 6px -1px rgba(20, 45, 67, 0.07), 0 10px 20px -2px rgba(20, 45, 67, 0.06)',
        'telecom': '0 4px 14px 0 rgba(23, 105, 170, 0.25)',
        'glacier': '0 0 15px -3px rgba(167, 216, 240, 0.4)',
        'glow-blue': '0 0 20px -5px rgba(23, 105, 170, 0.35)',
        'glow-cyan': '0 0 20px -5px rgba(67, 198, 219, 0.35)',
      },
      borderRadius: {
        'enterprise': '10px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
}
