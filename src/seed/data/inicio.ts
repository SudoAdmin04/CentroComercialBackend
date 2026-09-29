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
];
