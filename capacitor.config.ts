import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.goodplate.app',
  appName: 'Good Plate',
  webDir: 'dist',
  ios: { contentInset: 'always' },
  android: { allowMixedContent: false },
};

export default config;
