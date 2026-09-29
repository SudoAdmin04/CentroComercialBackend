import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';

export interface IAlmacenOrdenPagedResponse<T> extends IPaginatedResponse<T> {
  ordenesSalida: number;
  ordenesEntrada: number;
  alertas: number;
}
