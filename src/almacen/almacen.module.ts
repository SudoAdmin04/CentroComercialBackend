import { Module } from '@nestjs/common';
import { AlmacenService } from './services/almacen/almacen.service';
import { AlmacenController } from './controllers/almacen/almacen.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Almacen } from './entities/almacen.entity';
import { Inventario } from './entities/inventario.entity';
import { CategoriaProducto } from './entities/categoria-producto.entity';
import { UnidadMedida } from './entities/unidad-medida.entity';
import { InventarioService } from './services/inventario/inventario.service';
import { ProductoService } from './services/producto/producto.service';
import { UnidadMedidaService } from './services/unidad-medida/unidad-medida.service';
import { UnidadMedidaController } from './controllers/unidad-medida/unidad-medida.controller';
import { Producto } from './entities/producto.entity';
import { ProductoController } from './controllers/producto/producto.controller';
import { CategoriaProductoController } from './controllers/categoria-producto/categoria-producto.controller';
import { CategoriaProductoService } from './services/categoria-producto/categoria-producto.service';
import { NotificacionesModule } from 'src/notificaciones/notification.module';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { AlmacenNotificationListener } from './almacen-notification.listener';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Almacen,
      Inventario,
      Producto,
      CategoriaProducto,
      UnidadMedida,
    ]),
    UsuarioModule,
  ],
  controllers: [
    AlmacenController,
    ProductoController,
    UnidadMedidaController,
    CategoriaProductoController,
  ],
  providers: [
    AlmacenService,
    InventarioService,
    ProductoService,
    UnidadMedidaService,
    CategoriaProductoService,
    AlmacenNotificationListener,
  ],
  exports: [InventarioService, ProductoService],
})
export class AlmacenModule {}
