import { Logger } from '@nestjs/common';
import { basename, resolve } from 'path';
import { unlink, access } from 'fs/promises';

const logger = new Logger('FileUtility');

/**
 * Elimina de forma asíncrona una lista de archivos dentro de un subdirectorio permitido.
 *
 * @param paths Arreglo de nombres de archivo o rutas relativas (ej. ['foto1.jpg', 'foto2.jpg'])
 * @param folder Subcarpeta permitida dentro de /uploads (ej. 'perfiles')
 * @returns `true` si TODOS los archivos pasados se borraron correctamente.
 *          `false` si NO todos los archivos pasados se borraron correctamente.
 */

export const deleteFiles = async (
  paths: string[],
  folder: string,
): Promise<boolean> => {
  if (!paths || paths.length === 0) return true;

  const targetDir = resolve(process.cwd(), 'uploads', folder);

  const results = await Promise.allSettled(
    paths.map(async (filename) => {
      if (!filename) return false;

      const baseFileName = basename(filename);

      const destPath = resolve(targetDir, baseFileName);

      if (!destPath.startsWith(targetDir)) {
        logger.error(`⛔ Intento de Path Traversal bloqueado: ${destPath}`);
        return false;
      }

      try {
        await access(destPath);
        await unlink(destPath);
        logger.log(`✅ Archivo eliminado exitosamente: ${destPath}`);
        return true;
      } catch (error) {
        if (error.code === 'ENOENT') {
          logger.warn(
            `⚠️ El archivo no existe, se saltó la eliminación: ${destPath}`,
          );
          return true;
        } else {
          logger.error(
            `❌ Error al intentar eliminar ${destPath}: ${error.message}`,
          );
          return false;
        }
      }
    }),
  );

  const allDeleted = results.every(
    (result) => result.status === 'fulfilled' && result.value === true,
  );

  return allDeleted;
};
