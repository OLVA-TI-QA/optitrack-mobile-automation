import path from 'path';
import AndroidCapabilitiesBuilder from '../builders/AndroidCapabilitiesBuilder';

const defaultApkPath = path.resolve('./apps/optitrack.apk');
const appSource = process.env.APP_SOURCE ?? 'apk';
const deviceName = process.env.DEVICE_NAME ?? 'Android Emulator';
const platformVersion = process.env.PLATFORM_VERSION ?? '16';
const appPackage = process.env.APP_PACKAGE;
const appActivity = process.env.APP_ACTIVITY;
const appPath = process.env.APP_PATH ?? defaultApkPath;
const noReset = process.env.NO_RESET === 'true';
const autoGrantPermissions = process.env.AUTO_GRANT_PERMISSIONS !== 'false';
const appWaitActivity = process.env.APP_WAIT_ACTIVITY ?? 'com.olvati.optitrack2022.ui.view.*';
const appWaitDuration = Number(process.env.APP_WAIT_DURATION ?? '20000');

const builder = new AndroidCapabilitiesBuilder()
  .setDeviceName(deviceName)
  .setPlatformVersion(platformVersion)
  .setAutoGrantPermissions(autoGrantPermissions)
  .setAppWaitActivity(appWaitActivity)
  .setAppWaitDuration(appWaitDuration)
  .setNoReset(noReset);

if (appSource === 'installed') {
  if (!appPackage || !appActivity) {
    throw new Error('APP_PACKAGE y APP_ACTIVITY son obligatorios cuando APP_SOURCE=installed');
  }

  builder.setAppPackage(appPackage).setAppActivity(appActivity);
} else {
  builder.setApp(appPath);
}

export const androidCapabilities = builder.build();
