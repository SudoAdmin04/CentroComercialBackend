import { BadRequestException } from '@nestjs/common';

export const imageFileFilter = (
  _req: any,
  file: Express.Multer.File,
  cb: (error: Error | null, acceptFile: boolean) => void,
) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedMimes.includes(file.mimetype)) {
    cb(new BadRequestException(`Tipo de archivo no permitido: ${file.mimetype}. Solo se aceptan JPEG, PNG y WebP.`), false);
    return;
  }
  cb(null, true);
};
