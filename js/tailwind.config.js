tailwind.config = {
  theme: {
    extend: {
      colors: {
        're-purple': '#4A148C',
        're-purple-light': '#7C4DFF',
        're-purple-dark': '#1A0033',
        're-black': '#121212',
        're-gray': '#1E1E2E',
        're-gray-light': '#2A2A3E',
        're-white': '#F5F5F5',
        're-gold': '#FFD700',
        're-red': '#FF1744',
        're-green': '#00E676',
        're-blue': '#448AFF',
        're-orange': '#FF9100',
      },
      fontFamily: {
        'game': ['"Microsoft YaHei"', '"PingFang SC"', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in': 'slideIn 0.4s ease-out',
        'shake': 'shake 0.5s ease-in-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'death-flash': 'deathFlash 1s ease-in-out',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      }
    }
  }
}
