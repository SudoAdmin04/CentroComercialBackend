import { Module } from '@nestjs/common';
import { SocketModule } from './sockets/socket.module';
import { MailModule } from 'src/mail/mail.module';

@Module({
  imports: [SocketModule, MailModule],
  exports: [SocketModule, MailModule],
})
export class CommonModule {}
