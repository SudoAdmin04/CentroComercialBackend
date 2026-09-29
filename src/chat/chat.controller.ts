// import {
//   Body,
//   Controller,
//   Delete,
//   Get,
//   ParseIntPipe,
//   Post,
//   Query,
//   UseGuards,
// } from '@nestjs/common';
// import {
//   ApiBearerAuth,
//   ApiOperation,
//   ApiResponse,
//   ApiTags,
// } from '@nestjs/swagger';
// import { AuthGuard } from 'src/auth/guards/auth.guard';
// import { GetUser } from 'src/auth/decorators/get-user.decorator';
// import { ChatService } from './chat.service';
// import { CrearConversacionDto } from './dto/crear-conversacion.dto';
// import { AgregarParticipanteDto } from './dto/agregar-participante.dto';
// import { PaginacionDto } from 'src/common/dtos/paginacion.dto';

// @ApiTags('Chat')
// @ApiBearerAuth('access-token')
// @UseGuards(AuthGuard)
// @Controller('chat')
// export class ChatController {
//   constructor(private readonly chatService: ChatService) {}

//   @Get('conversaciones')
//   @ApiOperation({ summary: 'Obtener conversaciones del usuario autenticado' })
//   @ApiResponse({
//     status: 200,
//     description: 'Lista de conversaciones con último mensaje y no leídos.',
//   })
//   obtenerConversaciones(@GetUser('sub') usuarioId: number) {
//     return this.chatService.obtenerConversaciones(usuarioId);
//   }

//   @Post('conversaciones')
//   @ApiOperation({ summary: 'Crear una nueva conversación' })
//   @ApiResponse({
//     status: 201,
//     description: 'Conversación creada correctamente.',
//   })
//   crearConversacion(
//     @GetUser('sub') usuarioId: number,
//     @Body() dto: CrearConversacionDto,
//   ) {
//     return this.chatService.crearConversacion(usuarioId, dto);
//   }

//   @Get('conversaciones/id/mensajes')
//   @ApiOperation({ summary: 'Obtener mensajes de una conversación (paginado)' })
//   @ApiResponse({ status: 200, description: 'Mensajes paginados.' })
//   obtenerMensajes(
//     @GetUser('sub') usuarioId: number,
//     @Query('id', ParseIntPipe) conversacionId: number,
//     @Query() paginacion: PaginacionDto,
//   ) {
//     return this.chatService.obtenerMensajes(
//       conversacionId,
//       usuarioId,
//       paginacion,
//     );
//   }

//   @Post('conversaciones/id/participantes')
//   @ApiOperation({ summary: 'Agregar participante a una conversación grupal' })
//   @ApiResponse({ status: 201, description: 'Participante agregado.' })
//   agregarParticipante(
//     @Query('id', ParseIntPipe) conversacionId: number,
//     @Body() dto: AgregarParticipanteDto,
//   ) {
//     return this.chatService.agregarParticipante(conversacionId, dto.usuarioId);
//   }

//   @Delete('conversaciones/conversacionId/participantes/usuarioId')
//   @ApiOperation({ summary: 'Eliminar participante de una conversación grupal' })
//   @ApiResponse({ status: 200, description: 'Participante eliminado.' })
//   eliminarParticipante(
//     @Query('conversacionId', ParseIntPipe) conversacionId: number,
//     @Query('usuarioId', ParseIntPipe) usuarioId: number,
//   ) {
//     return this.chatService.eliminarParticipante(conversacionId, usuarioId);
//   }
// }
