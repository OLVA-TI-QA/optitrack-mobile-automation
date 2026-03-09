import BaseScreen from '../core/BaseScreen';

const APP_ID = 'com.olvati.optitrack2022:id';
const LOGIN_ACTIVITY = '.ui.view.LoginActivity';

class LoginScreen extends BaseScreen {
  private get txtUsuario() {
    return $(`id=${APP_ID}/username`);
  }

  private get txtPassword() {
    return $(`id=${APP_ID}/password`);
  }

  private get btnIngresar() {
    return $(`id=${APP_ID}/btLogin`);
  }

  get lblError() {
    return $('//*[@text="Credenciales inválidas" or contains(@text,"incorrecta") or contains(@text,"no existe")]');
  }

  async estaEnLogin(): Promise<boolean> {
    if (await this.isDisplayed(this.txtUsuario)) {
      return true;
    }

    try {
      const currentActivity = await browser.execute('mobile: getCurrentActivity');
      return String(currentActivity).endsWith(LOGIN_ACTIVITY);
    } catch {
      return false;
    }
  }

  async ingresarUsuario(usuario: string): Promise<void> {
    await this.clearAndType(this.txtUsuario, usuario);
  }

  async ingresarPassword(password: string): Promise<void> {
    await this.clearAndType(this.txtPassword, password);
  }

  async tapIngresar(): Promise<void> {
    await this.click(this.btnIngresar);
  }

  async login(usuario: string, password: string): Promise<void> {
    await this.ingresarUsuario(usuario);
    await this.ingresarPassword(password);
    await this.tapIngresar();
  }
}

export default new LoginScreen();
