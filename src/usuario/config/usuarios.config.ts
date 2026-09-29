// src/usuarios/config/usuarios.config.ts
import { registerAs } from '@nestjs/config';

export default registerAs('usuarios', () => ({
  // Transformamos el string separado por comas a un Array real
  allowedFolders: (process.env.ALLOWED_FOLDERS || 'perfiles')
    .split(',')
    .map((folder) => folder.trim().toLowerCase()),
  appEnv: process.env.APP_ENV,
}));
