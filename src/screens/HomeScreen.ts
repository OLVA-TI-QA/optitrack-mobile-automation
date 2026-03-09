import BaseScreen from '../core/BaseScreen';

const APP_ID = 'com.olvati.optitrack2022:id';
const HOME_ACTIVITY = '.ui.view.BottomNavigationActivity';

class HomeScreen extends BaseScreen {
  private get rootLayout() {
    return $(`id=${APP_ID}/root_layout`);
  }

  private get toolbarTitle() {
    return $(`id=${APP_ID}/textToolbar`);
  }

  async estaEnHome(timeout = 20000): Promise<boolean> {
    try {
      await browser.waitUntil(
        async () => {
          const currentActivity = await browser.execute('mobile: getCurrentActivity');
          if (!String(currentActivity).endsWith(HOME_ACTIVITY)) {
            return false;
          }

          if (await this.isDisplayed(this.rootLayout)) {
            return true;
          }

          return await this.isDisplayed(this.toolbarTitle);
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
