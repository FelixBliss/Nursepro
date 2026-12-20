import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.blissinnovation.nursepro',
  appName: 'Nursepro',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
