export const userFactory = {
  operadorValido: () => ({
    usuario: 'jsrios',
    password: 'olva24'
  }),

  passwordIncorrecto: () => ({
    usuario: 'operador_qa',
    password: 'clave_incorrecta'
  }),

  usuarioInexistente: () => ({
    usuario: 'usuario_fake',
    password: '123456'
  }),

  vacio: () => ({
    usuario: '',
    password: ''
  })
};
