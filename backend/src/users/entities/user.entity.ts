export class UserEntity {
  id = '';
  nome = '';
  email = '';
  cpf = '';
  telefone = '';
  senha?: string;
  foto?: string | null;
  role = '';
  status = '';
  createdAt = new Date();
  updatedAt = new Date();
  ultimoLogin?: Date | null;
  emailVerificado = false;
  provider = '';
  refreshToken?: string | null;
}
