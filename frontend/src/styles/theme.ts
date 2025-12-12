// Design system configuration
export const theme = {
  colors: {
    // Deep space black series
    dark: {
      900: '#0a0e1a',
      800: '#0f1420',
      700: '#1a1f2e',
      600: '#252b3d',
      500: '#2f3647',
    },
    // Neon blue series
    neon: {
      blue: '#00f0ff',
      blueDark: '#0099cc',
      blueLight: '#66f3ff',
    },
    // Electric purple series
    electric: {
      purple: '#b537ff',
      purpleDark: '#8e2bc8',
      purpleLight: '#d07aff',
    },
    // Gradient colors
    gradient: {
      primary: 'linear-gradient(135deg, #b537ff 0%, #00f0ff 100%)',
      secondary: 'linear-gradient(135deg, #8e2bc8 0%, #0099cc 100%)',
      dark: 'linear-gradient(180deg, #0a0e1a 0%, #1a1f2e 100%)',
    },
    // Status colors
    success: '#00ff88',
    warning: '#ffaa00',
    error: '#ff3366',
    info: '#00ccff',
  },
  shadows: {
    neon: '0 0 20px rgba(0, 240, 255, 0.5)',
    purple: '0 0 20px rgba(181, 55, 255, 0.5)',
    card: '0 10px 40px rgba(0, 0, 0, 0.3)',
  },
  animations: {
    pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    glow: 'glow 2s ease-in-out infinite alternate',
    slideIn: 'slideIn 0.5s ease-out',
  },
};



