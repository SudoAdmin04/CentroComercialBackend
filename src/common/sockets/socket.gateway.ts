import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Server, Socket } from 'socket.io';
import { SocketService } from './socket.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class SocketGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly socketService: SocketService,
  ) {}

  afterInit(server: Server) {
    this.socketService.setServer(server);
  }

  async handleConnection(socket: Socket) {
    try {
      const authHeader = socket.handshake.headers.authorization;
      if (!authHeader) {
        throw new UnauthorizedException('Token no proporcionado');
      }

      const token = authHeader.replace('Bearer ', '');
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      socket.data.user = payload;
      socket.join(`user:${payload.sub}`);
      socket.join(`rol:${payload.rolId}`);
    } catch {
      socket.disconnect();
    }
  }

  handleDisconnect(_socket: Socket) {}

  @SubscribeMessage('join:grupo')
  handleJoinGrupo(client: Socket, payload: { grupo: string }) {
    if (payload?.grupo) {
      client.join(`grupo:${payload.grupo}`);
    }
  }

  @SubscribeMessage('leave:grupo')
  handleLeaveGrupo(client: Socket, payload: { grupo: string }) {
    if (payload?.grupo) {
      client.leave(`grupo:${payload.grupo}`);
    }
  }
}
