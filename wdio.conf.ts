import type { Capabilities, Options } from '@wdio/types';
import { androidCapabilities } from './src/config/capabilities/android.capabilities';

export const config: Options.Testrunner & Capabilities.WithRequestedTestrunnerCapabilities = {
  runner: 'local',
  framework: 'mocha',
  specs: ['./src/tests/**/*.ts'],
  maxInstances: 1,
  logLevel: 'info',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,
  services: [
    ['appium', {
      command: 'appium'
    }]
  ],
  port: 4723,
  capabilities: [androidCapabilities],
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 180000
  }
};

export default config;
