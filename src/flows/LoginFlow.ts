import LoginScreen from '../screens/LoginScreen';

class LoginFlow {
  async iniciarSesion(usuario: string, password: string) {
    await LoginScreen.login(usuario, password);
  }
}

export default new LoginFlow();
