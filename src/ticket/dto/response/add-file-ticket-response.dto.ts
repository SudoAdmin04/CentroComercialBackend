import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class FileTicketDto {
  @ApiProperty({
    example: 1,
    description: 'Id del adjunto',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: '/path/example/image.jpg',
  })
  @Expose()
  ruta: string;
}

export class AddFileTicketResponseDto {
  @ApiProperty({
    example: '9ae3f5d4-33ce-47f1-b2d7-15719f42c4',
  })
  ticketUuid: string;

  @ApiProperty({
    type: () => [FileTicketDto],
  })
  @Type(() => FileTicketDto)
  @Expose()
  adjuntos: FileTicketDto[];
}
