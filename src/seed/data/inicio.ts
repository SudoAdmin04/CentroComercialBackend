import { LocalStatus } from 'src/local/enum/status-enum';
import { LocalFileType } from 'src/local/enum/file-types-enum';

interface SeedRoles {
  descripcion: string;
}

interface SeedPantallas {
  nombre: string;
  ruta: string;
  icono: string;
  orden: number;
  padreId?: number;
  subMenu?: string;
}

interface SeedUsuarios {
  nombreUsuario: string;
  correo: string;
  contrasena: string;
  rolId: number;
  perfil: SeedPerfil;
  rfc?: string;
  telefono?: string;
}

interface SeedPerfil {
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  genero?: string;
  fechaNacimiento?: string;
  foto?: string;
}

interface SeedPermisos {
  pantallaId: number;
  ver: boolean;
  crear: boolean;
  editar: boolean;
  eliminar: boolean;
  adjuntos: boolean;
  reportes: boolean;
}

export interface SeedPermisoFull {
  usuarioId: number;
  rolId: number;
  pantallas: SeedPermisos[];
}

export interface SeedPlaza {
  nombre: string;
  calle: string;
  colonia: string;
  estado: string;
  ciudad: string;
  telefono: string;
  cp: string;
  numeroLocales: number;
  fechaInauguracion: string;
}

export interface SeedLocal {
  nombre: string;
  codigo: string;
  descripcion: string;
  estatus: LocalStatus;
  costo: number;
  superficie: number;
  piso: number;
  observaciones: string;
  amenidades?: Record<string, any>;
  plazaIndex: number;
}

export interface SeedLocalAdjunto {
  localIndex: number;
  tipoDocumento: LocalFileType;
  ruta: string;
  fechaVencimiento?: string;
}

export interface SeedContrato {
  localIndex: number;
  usuarioIndex: number;
  folio: string;
  fechaInicio: string;
  fechaTermino: string;
}

export const roles: SeedRoles[] = [
  {
    descripcion: 'AdministraGOD',
  },
  {
    descripcion: 'Administrador',
  },
  {
    descripcion: 'Locatario',
  },
  {
    descripcion: 'Mantenimiento',
  },
  {
    descripcion: 'bot-notificaciones',
  },
  {
    descripcion: 'Visita',
  },
];

export const pantallas: SeedPantallas[] = [
  {
    nombre: 'Dashboard',
    ruta: '/dashboard',
    icono: 'i-heroicons-chart-bar-square',
    orden: 10,
  },
  {
    nombre: 'Tickets',
    ruta: '/tickets',
    icono: 'i-heroicons-ticket',
    orden: 20,
  },

  {
    nombre: 'Mapa',
    ruta: '/locales',
    icono: 'i-heroicons-map',
    orden: 30,
  },
  {
    nombre: 'Arrendatarios',
    ruta: '/arrendatarios',
    icono: 'i-heroicons-users',
    orden: 40,
  },
  {
    nombre: 'Finanzas',
    ruta: '/finanzas',
    icono: 'i-heroicons-currency-dollar',
    orden: 50,
  },
  {
    nombre: 'Calendario',
    ruta: '/calendario',
    icono: 'i-heroicons-calendar-days',
    orden: 60,
  },
  {
    nombre: 'Mantenimientos',
    ruta: '/mantenimientos',
    icono: 'i-heroicons-wrench-screwdriver',
    orden: 70,
  },
  {
    nombre: 'Reportes',
    ruta: '/reportes',
    icono: 'i-heroicons-chart-bar',
    orden: 80,
  },
  {
    nombre: 'Almacén',
    ruta: '/almacen',
    icono: 'i-heroicons-archive-box',
    orden: 90,
  },
  {
    nombre: 'Bóveda Digital',
    ruta: '/boveda',
    icono: 'i-heroicons-lock-closed',
    orden: 100,
  },
  {
    nombre: 'Configuración General',
    ruta: '/configuracion',
    icono: 'i-heroicons-cog-6-tooth',
    orden: 110,
  },
  {
    nombre: 'Usuarios',
    ruta: '/configuracion/usuarios',
    icono: 'i-heroicons-user-group',
    orden: 120,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Roles',
    ruta: '/configuracion/roles',
    icono: 'i-heroicons-lock-closed',
    orden: 130,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Plazas',
    ruta: '/configuracion/plazas',
    icono: 'i-heroicons-building-office-2',
    orden: 140,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Locales ',
    ruta: '/configuracion/locales',
    icono: 'i-heroicons-building-storefront',
    orden: 150,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Bitácora de Accesos',
    ruta: '/configuracion/bitacora',
    icono: 'i-heroicons-clipboard-document-list',
    orden: 160,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Documentos',
    ruta: '/configuracion/documentos',
    icono: 'i-heroicons-folder',
    orden: 170,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Pantallas',
    ruta: '/configuracion/pantallas',
    icono: 'i-heroicons-computer-desktop',
    orden: 180,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
  {
    nombre: 'Permisos',
    ruta: '/configuracion/permisos',
    icono: 'i-heroicons-lock-closed',
    orden: 190,
    subMenu: 'Configuraciones',
    padreId: 11,
  },
];

export const usuarios: SeedUsuarios[] = [
  {
    nombreUsuario: 'admin',
    correo: 'admin@ticsa.mx',
    contrasena: 'TestPass123#',
    rolId: 1,
    perfil: {
      nombre: 'Ticsa',
      apellidoPaterno: 'God',
      apellidoMaterno: 'God',
      genero: 'M',
      fechaNacimiento: '1990-01-01',
    },
  },
  {
    nombreUsuario: 'Sistema',
    correo: 'sistema@ticsa.mx',
    contrasena: 'TestPass123#',
    rolId: 5,
    perfil: {
      nombre: 'Sistema',
      apellidoPaterno: 'Sistema',
      apellidoMaterno: 'Sistema',
      genero: 'M',
      fechaNacimiento: '1990-01-01',
    },
  },
  {
    nombreUsuario: 'visita',
    correo: 'visita@ticsa.mx',
    contrasena: '12345',
    rolId: 6,
    rfc: 'VIVI900101ABC',
    telefono: '5555001122',
    perfil: {
      nombre: 'Usuario',
      apellidoPaterno: 'Visita',
      apellidoMaterno: 'Demo',
      genero: 'M',
      fechaNacimiento: '1990-01-01',
    },
  },
];

export const permisos: SeedPermisoFull[] = [
  {
    rolId: 1,
    usuarioId: 1,
    pantallas: [
      {
        pantallaId: 1,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 2,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 3,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 4,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 5,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 6,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 7,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 8,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 9,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 10,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 11,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 12,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 13,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 14,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 15,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 16,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 17,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 18,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 19,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
    ],
  },
  {
    rolId: 2,
    usuarioId: 1,
    pantallas: [
      {
        pantallaId: 1,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 2,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 3,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 4,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 5,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 6,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 7,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 8,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 9,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 10,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 11,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 12,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 13,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 14,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 15,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 16,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 17,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 18,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 19,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
    ],
  },
  {
    rolId: 3,
    usuarioId: 1,
    pantallas: [
      {
        pantallaId: 2,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: false,
        reportes: false,
      },
      {
        pantallaId: 3,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
      {
        pantallaId: 6,
        ver: true,
        crear: true,
        editar: true,
        eliminar: true,
        adjuntos: true,
        reportes: true,
      },
    ],
  },
  {
    // Rol Visita (solo lectura): todo excepto Usuarios(12), Roles(13),
    // Bitácora(16), Pantallas(18) y Permisos(19).
    rolId: 6,
    usuarioId: 1,
    pantallas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14, 15, 17].map(
      (pantallaId) => ({
        pantallaId,
        ver: true,
        crear: false,
        editar: false,
        eliminar: false,
        adjuntos: false,
        reportes: false,
      }),
    ),
  },
];

export const plazas: SeedPlaza[] = [
  {
    nombre: 'Plaza Aura Ixtapaluca',
    calle: 'Av. Cuauhtémoc #123',
    colonia: 'Santa Bárbara',
    estado: 'Estado de México',
    ciudad: 'Ixtapaluca',
    telefono: '5555864312',
    cp: '56530',
    numeroLocales: 12,
    fechaInauguracion: '2022-06-15',
  },
];

export const locales: SeedLocal[] = [
  {
    nombre: 'Café Aroma',
    codigo: 'A-101',
    descripcion: 'Cafetería de especialidad con barra de métodos artesanales',
    estatus: LocalStatus.DISPONIBLE,
    costo: 18500,
    superficie: 65.5,
    piso: 1,
    observaciones: 'Cuenta con salida directa al patio central',
    amenidades: {
      terraza: true,
      aireAcondicionado: true,
      accesibilidad: true,
      instalacionesElectricas: true,
      instalacionesDeAgua: true,
    },
    plazaIndex: 1,
  },
  {
    nombre: 'Farmacia Vida',
    codigo: 'B-102',
    descripcion: 'Farmacia con consultorio médico anexo',
    estatus: LocalStatus.DISPONIBLE,
    costo: 22000,
    superficie: 80,
    piso: 1,
    observaciones: 'Requiere permiso sanitario vigente para operar',
    amenidades: {
      aireAcondicionado: true,
      zonaDeDescarga: true,
      accesibilidad: true,
      instalacionesElectricas: true,
      instalacionesDeAgua: true,
    },
    plazaIndex: 1,
  },
  {
    nombre: 'Restaurante El Sazón',
    codigo: 'C-201',
    descripcion:
      'Restaurante de comida mexicana con capacidad para 80 comensales',
    estatus: LocalStatus.MANTENIMIENTO,
    costo: 35000,
    superficie: 150.75,
    piso: 2,
    observaciones: 'En remodelación de cocina hasta nuevo aviso',
    amenidades: {
      terraza: true,
      vistaAlPatio: true,
      zonaDeDescarga: true,
      instalacionesDeGas: true,
      instalacionesElectricas: true,
      instalacionesDeAgua: true,
    },
    plazaIndex: 1,
  },
  {
    nombre: 'Moda Urbana',
    codigo: 'D-202',
    descripcion: 'Tienda de ropa juvenil y accesorios',
    estatus: LocalStatus.DISPONIBLE,
    costo: 28000,
    superficie: 110,
    piso: 2,
    observaciones: 'Local esquinero con doble aparador',
    amenidades: {
      aireAcondicionado: true,
      vistaAlPatio: true,
      accesibilidad: true,
      instalacionesElectricas: true,
    },
    plazaIndex: 1,
  },
  {
    nombre: 'Librería El Faro',
    codigo: 'E-301',
    descripcion: 'Librería y papelería con sala de lectura infantil',
    estatus: LocalStatus.DISPONIBLE,
    costo: 15000,
    superficie: 55,
    piso: 3,
    observaciones: 'Ideal para actividades culturales los fines de semana',
    amenidades: {
      aireAcondicionado: true,
      accesibilidad: true,
      instalacionesElectricas: true,
    },
    plazaIndex: 1,
  },
];

export const localesAdjuntos: SeedLocalAdjunto[] = [
  {
    localIndex: 1,
    tipoDocumento: LocalFileType.INE,
    ruta: '/uploads/locales-adjuntos/seed/ine-cafe-aroma.pdf',
  },
  {
    localIndex: 1,
    tipoDocumento: LocalFileType.PLANO_CONSTRUCCION,
    ruta: '/uploads/locales-adjuntos/seed/plano-cafe-aroma.pdf',
  },
  {
    localIndex: 2,
    tipoDocumento: LocalFileType.RFC,
    ruta: '/uploads/locales-adjuntos/seed/rfc-farmacia-vida.pdf',
  },
  {
    localIndex: 2,
    tipoDocumento: LocalFileType.PERMISO_OPERACION,
    ruta: '/uploads/locales-adjuntos/seed/permiso-farmacia-vida.pdf',
    fechaVencimiento: '2026-12-31',
  },
  {
    localIndex: 3,
    tipoDocumento: LocalFileType.PLANO_CONSTRUCCION,
    ruta: '/uploads/locales-adjuntos/seed/plano-el-sazon.pdf',
  },
  {
    localIndex: 3,
    tipoDocumento: LocalFileType.IMAGEN_DEMOSTRACION,
    ruta: '/uploads/locales-adjuntos/seed/fachada-el-sazon.jpg',
  },
  {
    localIndex: 4,
    tipoDocumento: LocalFileType.INE,
    ruta: '/uploads/locales-adjuntos/seed/ine-moda-urbana.pdf',
  },
  {
    localIndex: 4,
    tipoDocumento: LocalFileType.RECIBO_LUZ,
    ruta: '/uploads/locales-adjuntos/seed/luz-moda-urbana.pdf',
    fechaVencimiento: '2026-11-30',
  },
  {
    localIndex: 5,
    tipoDocumento: LocalFileType.CURP,
    ruta: '/uploads/locales-adjuntos/seed/curp-libreria-faro.pdf',
  },
  {
    localIndex: 5,
    tipoDocumento: LocalFileType.RECIBO_AGUA,
    ruta: '/uploads/locales-adjuntos/seed/agua-libreria-faro.pdf',
    fechaVencimiento: '2026-10-31',
  },
];

export const contratos: SeedContrato[] = [
  {
    localIndex: 1,
    usuarioIndex: 3,
    folio: 'A-101-2026-2028',
    fechaInicio: '2026-01-15',
    fechaTermino: '2028-01-14',
  },
  {
    localIndex: 2,
    usuarioIndex: 3,
    folio: 'B-102-2026-2028',
    fechaInicio: '2026-01-15',
    fechaTermino: '2028-01-14',
  },
  {
    localIndex: 3,
    usuarioIndex: 3,
    folio: 'C-201-2026-2028',
    fechaInicio: '2026-01-15',
    fechaTermino: '2028-01-14',
  },
  {
    localIndex: 4,
    usuarioIndex: 3,
    folio: 'D-202-2026-2028',
    fechaInicio: '2026-01-15',
    fechaTermino: '2028-01-14',
  },
  {
    localIndex: 5,
    usuarioIndex: 3,
    folio: 'E-301-2026-2028',
    fechaInicio: '2026-01-15',
    fechaTermino: '2028-01-14',
  },
];
