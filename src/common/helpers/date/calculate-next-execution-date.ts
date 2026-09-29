import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';

export function getNextExecutionDate(
  frequency: MantenimientoFrecuencia,
  initialDate: Date,
  weekDays?: number[],
  interval?: number,
): Date {
  const nextDate = new Date(initialDate);

  switch (frequency) {
    case MantenimientoFrecuencia.DIARIO:
      nextDate.setDate(nextDate.getDate() + (interval ? interval : 1));
      break;
    case MantenimientoFrecuencia.SEMANAL:
      nextDate.setDate(nextDate.getDate() + 7);
      break;
    case MantenimientoFrecuencia.MENSUAL:
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;
    case MantenimientoFrecuencia.ANUAL:
      nextDate.setFullYear(nextDate.getFullYear() + 1);
      break;
    case MantenimientoFrecuencia.PERSONALIZADO:
      if (interval && interval !== 0) {
        nextDate.setDate(nextDate.getDate() + interval);
      }

      if (weekDays && weekDays.length !== 0) {
        while (
          !weekDays.includes(nextDate.getDay()) ||
          nextDate.getDate() === initialDate.getDate()
        ) {
          nextDate.setDate(nextDate.getDate() + 1);
        }
      }

      break;
  }

  return nextDate;
}
