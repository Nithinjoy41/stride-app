import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.stride.local',
  appName: 'STRIDE',
  webDir: 'dist',
  server: {
    // Allow plain HTTP requests to your local PC backend on LAN / emulator
    cleartext: true,
    androidScheme: 'http'
  },
  android: {
    allowMixedContent: true
  }
};

export default config;
