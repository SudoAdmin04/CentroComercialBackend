export enum LocalFileType {
  INE = 'INE',
  CURP = 'CURP',
  RFC = 'RFC',
  PERMISO_OPERACION = 'PERMISO_OPERACION',
  RECIBO_LUZ = 'RECIBO_LUZ',
  RECIBO_AGUA = 'RECIBO_AGUA',
  RECIBO_TELEFONIA = 'RECIBO_TELEFONIA',
  RECIBO_INTERNET = 'RECIBO_INTERNET',
  RECIBO_GAS = 'RECIBO_GAS',
  IMAGEN_DEMOSTRACION = 'IMAGEN_DEMOSTRACION',
  PLANO_CONSTRUCCION = 'PLANO_CONSTRUCCION',
}

export const CONFIG_VIGENCIA_DOCUMENTOS: Record<
  LocalFileType,
  { esUnico: boolean; mesesPeriodicidad: number }
> = {
  [LocalFileType.INE]: { esUnico: true, mesesPeriodicidad: 0 },
  [LocalFileType.CURP]: { esUnico: true, mesesPeriodicidad: 0 },
  [LocalFileType.RFC]: { esUnico: true, mesesPeriodicidad: 0 },
  [LocalFileType.PERMISO_OPERACION]: { esUnico: false, mesesPeriodicidad: 12 },
  [LocalFileType.RECIBO_LUZ]: { esUnico: false, mesesPeriodicidad: 2 },
  [LocalFileType.RECIBO_AGUA]: { esUnico: false, mesesPeriodicidad: 1 },
  [LocalFileType.RECIBO_TELEFONIA]: { esUnico: false, mesesPeriodicidad: 1 },
  [LocalFileType.RECIBO_INTERNET]: { esUnico: false, mesesPeriodicidad: 1 },
  [LocalFileType.RECIBO_GAS]: { esUnico: false, mesesPeriodicidad: 2 },
  [LocalFileType.IMAGEN_DEMOSTRACION]: {
    esUnico: false,
    mesesPeriodicidad: 0,
  },
  [LocalFileType.PLANO_CONSTRUCCION]: { esUnico: false, mesesPeriodicidad: 0 },
};
