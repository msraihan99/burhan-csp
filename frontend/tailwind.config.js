/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bob: {
          orange: '#F26522',
          orangeBright: '#FF7A38',
          orangeDark: '#D34D0E',
          orangeSoft: '#FFF1E8',
          navy: '#0B1221',
          navyMid: '#131D35',
          navyLight: '#1D2B4C',
          gold: '#F59E0B',
          ivory: '#FAF7F2',
          sand: '#F2ECE3',
          line: '#E6DDD0',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(11, 18, 33, 0.18)',
        glow: '0 18px 45px -12px rgba(242, 101, 34, 0.42)',
        glowLg: '0 28px 70px -16px rgba(242, 101, 34, 0.48)',
        card: '0 12px 32px -18px rgba(11, 18, 33, 0.12)',
        elevated: '0 30px 80px -30px rgba(11, 18, 33, 0.28)',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
    },
  },
  plugins: [],
};
