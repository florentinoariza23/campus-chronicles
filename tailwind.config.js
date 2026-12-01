/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          light: '#F4EAD2',
          DEFAULT: '#E9D9B7',
          dark: '#B99B6B',
          deep: '#9A7B4F',
        },
        ink: {
          DEFAULT: '#493729',
          dark: '#2C2017',
          muted: '#6E5A49',
        },
        gold: {
          light: '#E9B85D',
          DEFAULT: '#C49A50',
          dark: '#96712F',
        },
        forest: {
          light: '#6A8764',
          DEFAULT: '#526B4D',
          dark: '#3A4D36',
        },
        stone: {
          DEFAULT: '#817C70',
          mist: '#A7A69B',
        },
        night: {
          DEFAULT: '#282B29',
          deep: '#1C1E1C',
        }
      },
      fontFamily: {
        display: ['"Palatino Linotype"', '"Book Antiqua"', 'Georgia', '"Noto Serif SC"', '"Songti SC"', 'SimSun', 'serif'],
        serif: ['Georgia', 'Cambria', '"Times New Roman"', '"Noto Serif SC"', '"Songti SC"', 'STSong', 'SimSun', 'serif'],
        sans: ['system-ui', '-apple-system', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        'parchment': '0 10px 30px -5px rgba(40, 30, 20, 0.35), inset 0 0 24px rgba(185, 155, 107, 0.35)',
        'wood': '0 12px 28px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(233, 184, 93, 0.25)',
        'seal': '0 4px 12px rgba(73, 55, 41, 0.45), inset 0 2px 3px rgba(255,255,255,0.35)',
      }
    },
  },
  plugins: [],
}
