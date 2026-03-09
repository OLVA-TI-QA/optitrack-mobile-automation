import type { Capabilities } from '@wdio/types';

type AndroidCapabilitySet =
  & Capabilities.AppiumCapabilities
  & Capabilities.AppiumAndroidCapabilities
  & {
    platformName: string;
    'appium:automationName': string;
  };

export default class AndroidCapabilitiesBuilder {
  private capabilities: AndroidCapabilitySet = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:newCommandTimeout': 240
  };

  setDeviceName(deviceName: string) {
    this.capabilities['appium:deviceName'] = deviceName;
    return this;
  }

  setPlatformVersion(platformVersion: string) {
    this.capabilities['appium:platformVersion'] = platformVersion;
    return this;
  }

  setApp(appPath: string) {
    this.capabilities['appium:app'] = appPath;
    return this;
  }

  setAppPackage(appPackage: string) {
    this.capabilities['appium:appPackage'] = appPackage;
    return this;
  }

  setAppActivity(appActivity: string) {
    this.capabilities['appium:appActivity'] = appActivity;
    return this;
  }

  setAppWaitActivity(appWaitActivity: string) {
    this.capabilities['appium:appWaitActivity'] = appWaitActivity;
    return this;
  }

  setAppWaitDuration(appWaitDuration: number) {
    this.capabilities['appium:appWaitDuration'] = appWaitDuration;
    return this;
  }

  setNoReset(noReset: boolean) {
    this.capabilities['appium:noReset'] = noReset;
    return this;
  }

  setAutoGrantPermissions(autoGrantPermissions: boolean) {
    this.capabilities['appium:autoGrantPermissions'] = autoGrantPermissions;
    return this;
  }

  build(): Capabilities.RequestedStandaloneCapabilities {
    return this.capabilities as Capabilities.RequestedStandaloneCapabilities;
  }
}
