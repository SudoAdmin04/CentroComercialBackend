import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from './usuario/usuario.module';
import { RolesModule } from './roles/roles.module';
import { CommonModule } from './common/common.module';
import { PantallasModule } from './pantallas/pantallas.module';
import { PermisosModule } from './permisos/permisos.module';
import { BitacoraAccesosModule } from './bitacora-accesos/bitacora-accesos.module';
import { AuthModule } from './auth/auth.module';
import { SeedModule } from './seed/seed.module';
import { ChatModule } from './chat/chat.module';
import { UploadsModule } from './uploads/uploads.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path/posix';
import { PlazasModule } from './plazas/plazas.module';
import { LocalModule } from './local/local.module';
import { TicketModule } from './ticket/ticket.module';
import { CatalogosModule } from './catalogos/catalogos.module';
import { ContratoModule } from './contrato/contrato.module';
import * as Joi from 'joi';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { NotificacionesModule } from './notificaciones/notification.module';
import { CalendarioModule } from './calendario/calendario.module';
import { ScheduleModule } from '@nestjs/schedule';
import { JobModule } from './job/job.module';
import { AlmacenModule } from './almacen/almacen.module';
import { AlmacenOrdenModule } from './almacen-orden/almacen-orden.module';
import { MantenimientosModule } from './mantenimientos/mantenimientos.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        // Env
        APP_ENV: Joi.string().valid('PROD', 'DEV').default('DEV'),
        PORT: Joi.number().default(3000),

        // DB
        DB_NAME: Joi.string().required(),
        DB_USERNAME: Joi.string().required(),
        DB_PASSWORD: Joi.string().required(),
        DB_HOST: Joi.string().required(),
        DB_PORT: Joi.number().default(5432),

        // Carpetas accesibles
        ALLOWED_FOLDERS: Joi.string()
          .required()
          .default('perfiles')
          .description(
            'Lista de carpetas dentro de uploadas para servir recursos separadas por comas',
          ),

        // Tokens
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRES_IN: Joi.string().default('24h'),
        JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),
        PASSWORD_RESET_EXPIRES_IN: Joi.string().default('1h'),

        // Email
        EMAIL_HOST: Joi.string().required(),
        EMAIL_PORT: Joi.number().default(587),
        EMAIL_USER: Joi.string().required(),
        EMAIL_PASS: Joi.string().required(),
        EMAIL_FROM: Joi.string().required(),
        APP_URL: Joi.string().required(),
      }),
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
      serveStaticOptions: {
        index: false,
        maxAge: '1d',
      },
    }),
    ScheduleModule.forRoot({}),
    AlmacenModule,
    UsuarioModule,
    RolesModule,
    CommonModule,
    PantallasModule,
    PermisosModule,
    BitacoraAccesosModule,
    AuthModule,
    SeedModule,
    ChatModule,
    UploadsModule,
    PlazasModule,
    JobModule,
    LocalModule,
    TicketModule,
    CatalogosModule,
    ContratoModule,
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: '.',
    }),
    NotificacionesModule,
    CalendarioModule,
    AlmacenOrdenModule,
    MantenimientosModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
  ],
})
export class AppModule {}
