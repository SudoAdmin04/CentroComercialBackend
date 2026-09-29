export interface ITokenPayload {
  sub: number;
  rolId: number;
  rolNombre: string;
  nombreUsuario: string;
  correo: string;
  //TODO: agregar locales y plazas a los que pertenece el usuario
  locales: number[];
}
