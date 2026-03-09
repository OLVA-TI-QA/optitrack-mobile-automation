import BaseScreen from '../core/BaseScreen';

const APP_ID = 'com.olvati.optitrack2022:id';
const HOME_ACTIVITY = '.ui.view.BottomNavigationActivity';

class HomeScreen extends BaseScreen {
  get rootLayout() {
    return $(`id=${APP_ID}/root_layout`);
  }

  async estaEnHome(timeout = 10000): Promise<boolean> {
    if (await this.isDisplayed(this.rootLayout)) {
      return true;
    }

    try {
      await browser.waitUntil(
        async () => {
          const currentActivity = await browser.execute('mobile: getCurrentActivity');
          return String(currentActivity).endsWith(HOME_ACTIVITY);
        },
        { timeout, interval: 500 }
      );
      return true;
    } catch {
      return false;
    }
  }
}

export default new HomeScreen();
