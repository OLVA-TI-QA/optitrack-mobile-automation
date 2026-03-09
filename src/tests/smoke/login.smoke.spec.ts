import LoginFlow from '../../flows/LoginFlow';
import HomeScreen from '../../screens/HomeScreen';
import { userFactory } from '../../data/factories/userFactory';

describe('Smoke - Login Optitrack', () => {
  it('TC-LOGIN-P0-01 - debe permitir ingresar con credenciales válidas', async () => {
    const user = userFactory.operadorValido();

    await LoginFlow.iniciarSesion(user.usuario, user.password);

    await expect(await HomeScreen.estaEnHome()).toBe(true);
  });
});
