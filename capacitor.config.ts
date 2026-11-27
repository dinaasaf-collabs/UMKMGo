import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.umkmgo',
  appName: 'UMKMGo',
  webDir: 'dist',

  server: {
    cleartext: true
  }
};

export default config;