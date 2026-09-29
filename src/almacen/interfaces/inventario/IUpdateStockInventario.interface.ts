export interface IUpdateStockInventario {
  almacenId: number;
  productoId: number;
  cantidad: number;
  tipo: 'SUMAR' | 'RESTAR';
  usuarioId: number;
}
