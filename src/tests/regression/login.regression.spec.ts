import LoginFlow from '../../flows/LoginFlow';
import HomeScreen from '../../screens/HomeScreen';
import LoginScreen from '../../screens/LoginScreen';
import { userFactory } from '../../data/factories/userFactory';

describe('Regresión - Login Optitrack', () => {
  it('TC-LOGIN-P0-02 - no debe ingresar con contraseña incorrecta', async () => {
    const user = userFactory.passwordIncorrecto();

    await LoginFlow.iniciarSesion(user.usuario, user.password);

    await expect(await HomeScreen.estaEnHome(1500)).toBe(false);
    await expect(await LoginScreen.estaEnLogin()).toBe(true);
  });

  it('TC-LOGIN-P0-03 - no debe ingresar con usuario inexistente', async () => {
    const user = userFactory.usuarioInexistente();

    await LoginFlow.iniciarSesion(user.usuario, user.password);

    await expect(await HomeScreen.estaEnHome(1500)).toBe(false);
    await expect(await LoginScreen.estaEnLogin()).toBe(true);
  });

  it('TC-LOGIN-P0-04 - no debe ingresar con campos vacíos', async () => {
    const user = userFactory.vacio();

    await LoginFlow.iniciarSesion(user.usuario, user.password);

    await expect(await HomeScreen.estaEnHome(1500)).toBe(false);
    await expect(await LoginScreen.estaEnLogin()).toBe(true);
  });

  it('TC-LOGIN-P0-01 - login exitoso', async () => {
    const user = userFactory.operadorValido();

    await LoginFlow.iniciarSesion(user.usuario, user.password);

    await expect(await HomeScreen.estaEnHome()).toBe(true);
    await expect(await LoginScreen.estaEnLogin()).toBe(false);
  });
});
