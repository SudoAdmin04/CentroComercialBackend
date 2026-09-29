import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { UnauthorizedException } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  handleConnection(socket: Socket) {
    if (!socket.data.user) {
      socket.disconnect();
    }
  }

  handleDisconnect(_socket: Socket) {}

  @SubscribeMessage('chat:join')
  handleJoinConversacion(client: Socket, payload: { conversacionId: number }) {
    if (payload?.conversacionId) {
      client.join(`conversacion:${payload.conversacionId}`);
    }
  }

  @SubscribeMessage('chat:leave')
  handleLeaveConversacion(client: Socket, payload: { conversacionId: number }) {
    if (payload?.conversacionId) {
      client.leave(`conversacion:${payload.conversacionId}`);
    }
  }

  @SubscribeMessage('chat:send')
  async handleSend(client: Socket, payload: { conversacionId: number; contenido: string }) {
    const usuarioId = client.data.user?.sub;
    if (!usuarioId || !payload?.conversacionId || !payload?.contenido) return;

    const mensaje = await this.chatService.enviarMensaje(
      usuarioId,
      payload.conversacionId,
      payload.contenido,
    );

    this.server.to(`conversacion:${payload.conversacionId}`).emit('chat:mensaje', {
      conversacionId: payload.conversacionId,
      mensaje,
    });
  }

  @SubscribeMessage('chat:typing')
  handleTyping(client: Socket, payload: { conversacionId: number }) {
    const usuarioId = client.data.user?.sub;
    const nombreUsuario = client.data.user?.nombreUsuario;
    if (!usuarioId || !payload?.conversacionId) return;

    client.to(`conversacion:${payload.conversacionId}`).emit('chat:typing', {
      conversacionId: payload.conversacionId,
      usuarioId,
      nombreUsuario,
    });
  }

  @SubscribeMessage('chat:read')
  async handleRead(client: Socket, payload: { conversacionId: number; mensajeId: number }) {
    const usuarioId = client.data.user?.sub;
    if (!usuarioId || !payload?.conversacionId || !payload?.mensajeId) return;

    await this.chatService.marcarComoLeido(usuarioId, payload.conversacionId, payload.mensajeId);

    client.to(`conversacion:${payload.conversacionId}`).emit('chat:leido', {
      conversacionId: payload.conversacionId,
      usuarioId,
      mensajeId: payload.mensajeId,
    });
  }
}
