export type ProjectType = "ui" | "full-stack";

export interface ProjectScreenshot {
    src: string;
    alt: string;
    caption?: string;
}

export interface Project {
    slug: string;
    name: string;
    description: string;
    longDescription?: string[];
    highlights?: string[];
    type: ProjectType;
    category: string;
    tags: string[];
    metric: string;
    gradient: string;
    logo?: string;
    noGrid?: boolean;
    demoUrl?: string;
    githubUrl?: string;
    isPrivate?: boolean;
    logoFullSize?: boolean;
    demoTooltip?: string;
    githubTooltip?: string;
    videoUrl?: string;
    screenshots?: ProjectScreenshot[];
    /** Claves de TECH_ICON_MAP (ver ProjectDetail.tsx) con las tecnologías reales usadas. */
    techStack?: string[];
    /** Diagrama de arquitectura / modelo de datos (ej. esquema DBML exportado como imagen). */
    architectureImage?: ProjectScreenshot;
    /** false = no se muestra botón "Ver más" (ej. proyecto de cliente sin código/capturas propias). Default: true. */
    hasDetailPage?: boolean;
    /** true = en vez de ocultar el botón (hasDetailPage: false), muestra un botón deshabilitado "Próximamente". */
    comingSoon?: boolean;
}

export const projects: Project[] = [
    {
        slug: "smartmuni-software",
        name: "Smartmuni Software",
        type: "ui",
        category: "Frontend",
        description: "Evolución de la plataforma de gobierno digital Smartmuni, optimizando la estabilidad del sistema mediante corrección de errores críticos e implementación de funcionalidades a medida bajo demanda de municipalidades.",
        tags: ["Vue.js", "Quasar", "Frontend"],
        techStack: ["vuejs"],
        metric: "Mantenimiento & Nuevos Módulos",
        gradient: "#1615B1",
        logo: "/logo/smart-muni.svg",
        noGrid: true,
        isPrivate: true,
        hasDetailPage: false,
    },
    {
        slug: "nexttrip",
        name: "Sistema de Tracking Turístico NextTrip",
        type: "ui",
        category: "Frontend",
        description: "Plataforma web para la gestión integral y tracking en tiempo real de itinerarios turísticos, brindando una navegación fluida al usuario final.",
        tags: ["Next.js", "App Router", "Django APIs"],
        techStack: ["nextjs"],
        metric: "Frontend & Integración de APIs",
        gradient: "#263238",
        logo: "/logo/next-trip.svg",
        noGrid: true,
        demoUrl: "https://nexttriptech.com/",
        demoTooltip: "Ver landing page (Dashboard privado)",
        hasDetailPage: false,
    },
    {
        slug: "shopify-multistore-erp",
        name: "ERP Multitienda para Shopify",
        type: "full-stack",
        category: "Full stack",
        description: "ERP multiempresa para administrar varias tiendas Shopify desde un solo dashboard: catálogo, inventario por bodega, usuarios y permisos.",
        longDescription: [
            "ERP multitenant en desarrollo que permite a una empresa conectar varias tiendas de Shopify y administrarlas desde un único panel.",
            "Al conectar una tienda se toman sus datos directamente de Shopify y se pueden importar sus bodegas, productos con variantes e imágenes, y stock. El catálogo se gestiona con un editor de productos y variantes al estilo Shopify.",
            "Es un monorepo con API en NestJS, web en Next.js y un paquete de contratos compartido con esquemas Zod, para que ambos lados usen los mismos tipos y validaciones.",
        ],
        highlights: [
            "Arquitectura multiempresa: cada petición valida la pertenencia del usuario a la empresa, su rol y las tiendas a las que tiene acceso.",
            "Integración con el Admin API GraphQL de Shopify, con credenciales cifradas y renovación del token.",
            "Importación de ubicaciones, productos, variantes, imágenes y stock desde Shopify.",
            "Inventario por bodega con kardex y ajustes todo o nada, con control de cambios concurrentes.",
            "Autenticación por sesiones con el token hasheado en base de datos, rate limiting y permisos por rol.",
            "Esquema en PostgreSQL con migraciones versionadas en Drizzle ORM y documentación de la API con Swagger.",
        ],
        tags: ["Next.js", "NestJS", "Shopify API"],
        techStack: ["nextjs", "react", "mui", "nestjs", "postgres", "docker"],
        metric: "En desarrollo: Multitenant & Shopify GraphQL",
        gradient: "#0b2a1f",
        githubUrl: "https://github.com/jesuspaz3000/shopify-multistore-erp",
        logo: "/logo/logo-shopify-erp.svg",
        logoFullSize: true,
        noGrid: true,
        hasDetailPage: false,
        comingSoon: true,
    },
    {
        slug: "chambapro",
        name: "ChambaPro: Bolsa de Trabajo de Construcción",
        type: "full-stack",
        category: "Full stack",
        description: "Plataforma que conecta a quienes tienen una obra con maestros, operarios, ayudantes y profesionales de la construcción en el Perú, con landing pública y panel administrativo.",
        longDescription: [
            "ChambaPro es una bolsa de trabajo de construcción del Perú, con lanzamiento en Camaná (Arequipa). Quien tiene una obra publica que necesita maestros, operarios, ayudantes, ingenieros o arquitectos, y los trabajadores muestran su experiencia con fotos de sus trabajos o publican que están disponibles.",
            "Tiene dos caras: una web pública con landing, avisos \"Se necesita\", directorio de trabajadores y perfiles públicos (un \"CV sin papeles\"), y un panel para moderadores y administradores con resumen del día, moderación de avisos, gestión de usuarios y roles, y oferta y demanda por oficio.",
            "El contacto es por WhatsApp o con \"Me interesa\", siempre con sesión iniciada: el celular nunca viaja en la página y cada cuenta puede contactar a un máximo de 30 personas distintas por día. Las ubicaciones usan los códigos UBIGEO del INEI (departamento, provincia y distrito).",
            "Es un monorepo con npm workspaces: API en NestJS con Drizzle ORM y PostgreSQL, web en Next.js 16 (App Router y Cache Components) con MUI, y un paquete de contratos con esquemas Zod compartidos entre la API y la web.",
        ],
        highlights: [
            "Avisos \"Se necesita\" y \"Disponible\" con fotos, modalidades de pago (contrato, jornal, sueldo o a tratar) sugeridas según el oficio, vencimiento a los 30 días y renovación con un toque.",
            "Directorio de trabajadores con filtros por categoría, oficio, distrito, experiencia, herramientas propias y fotos, y perfil público que su dueño edita ahí mismo.",
            "Flujo \"Me interesa\": el cliente ve a los interesados y escribe a quien le convenza; al marcar el aviso como cubierto, a quienes no contactó les llega \"ya se cubrió\".",
            "Notificaciones en la campana y por correo, agrupadas por aviso para no saturar al cliente.",
            "Privacidad: el celular se pide con sesión y límite diario; las fotos se comprimen en el navegador (1600 px, ~300 KB) sin el EXIF ni la ubicación GPS, y la API verifica el tipo real por los bytes.",
            "Ingreso con celular o correo, sesión en cookie HttpOnly guardando solo el SHA-256 del token, y recuperación de contraseña con enlace de un solo uso.",
            "Panel con roles de moderador y administrador: KPIs, dónde faltan trabajadores, moderación de avisos, suspensión de cuentas, registro asistido y oferta y demanda por oficio de los últimos 30 días.",
            "Web y API en el mismo origen mediante el rewrite de Next (sin CORS), modo claro y oscuro, diseño responsive y API documentada con Swagger.",
        ],
        tags: ["Next.js", "NestJS", "PostgreSQL"],
        techStack: ["nextjs", "react", "mui", "nestjs", "postgres", "docker"],
        metric: "Full-Stack: Marketplace laboral & Panel admin",
        gradient: "#14191E",
        githubUrl: "https://github.com/jesuspaz3000/jobs-platform",
        logo: "/logo/logo-chambapro.svg",
        logoFullSize: true,
        noGrid: true,
        architectureImage: {
            src: "/image/chambapro/chambapro-diagrama-db.png",
            alt: "Modelo de datos de ChambaPro",
            caption: "Modelo de datos en PostgreSQL, definido con Drizzle ORM y documentado en DBML.",
        },
        screenshots: [
            { src: "/image/chambapro/landing.png", alt: "Landing pública de ChambaPro", caption: "Landing pública con buscador por oficio y distrito" },
            { src: "/image/chambapro/landing-zona.png", alt: "Selector de zona de ChambaPro", caption: "Selección de zona por ubicación o UBIGEO" },
            { src: "/image/chambapro/trabajos.png", alt: "Listado de avisos con panel de detalle en ChambaPro", caption: "Avisos \"Se necesita\" con filtros y panel de detalle" },
            { src: "/image/chambapro/trabajadores.png", alt: "Directorio de trabajadores de ChambaPro", caption: "Directorio de trabajadores con filtros" },
            { src: "/image/chambapro/publicar-aviso.png", alt: "Formulario para publicar un aviso en ChambaPro", caption: "Publicación guiada de avisos" },
            { src: "/image/chambapro/admin-inicio.png", alt: "Inicio del panel administrativo de ChambaPro", caption: "Panel admin: KPIs, pendientes y dónde faltan trabajadores" },
            { src: "/image/chambapro/admin-avisos.png", alt: "Moderación de avisos en ChambaPro", caption: "Moderación de avisos" },
            { src: "/image/chambapro/admin-usuarios.png", alt: "Gestión de usuarios y roles en ChambaPro", caption: "Usuarios, roles y registro asistido" },
            { src: "/image/chambapro/admin-oficios.png", alt: "Oferta y demanda por oficio en ChambaPro", caption: "Oferta y demanda por oficio" },
            { src: "/image/chambapro/tema-oscuro.png", alt: "Listado de avisos en modo oscuro en ChambaPro", caption: "Modo oscuro" },
            { src: "/image/chambapro/movil.png", alt: "Vista móvil de ChambaPro", caption: "Diseño responsive en móvil" },
        ],
    },
    {
        slug: "gestion-veterinaria",
        name: "Sistema de Gestión de Veterinarias",
        type: "full-stack",
        category: "Full stack",
        description: "ERP desarrollado como proyecto personal para clínicas veterinarias, el cual centraliza de forma segura el control de citas, historiales médicos y facturación.",
        longDescription: [
            "VetGest es un ERP full-stack para clínicas veterinarias construido de punta a punta como proyecto personal: diseño del esquema de base de datos, backend, frontend, seguridad, infraestructura de despliegue y puesta en producción.",
            "El sistema centraliza la operación completa de una clínica: agenda de citas, historia clínica unificada por mascota, vacunación y desparasitación con descuento automático de inventario, cirugías con validación de disponibilidad de personal, hospitalización con control de jaulas y evoluciones clínicas, y un módulo de ventas tipo POS con facturación, pagos parciales, notas de crédito y generación de recibos en PDF.",
            "Todo el acceso está protegido con autenticación JWT (access + refresh token en cookie HttpOnly) y un esquema de roles y permisos granular (RBAC) verificado tanto en el backend como en la interfaz.",
            "El backend cuenta con una suite de pruebas automatizadas basada en riesgo (JUnit 5, Mockito y MockMvc) que cubre citas, ventas e inventario, seguridad y RBAC, y se ejecuta en cada push con GitHub Actions. La API está documentada con Swagger.",
        ],
        highlights: [
            "Esquema de base de datos relacional con 40 tablas, diseñado primero en DBML antes de escribir una sola línea de backend.",
            "Backend en Spring Boot organizado por módulos de dominio, cada uno con su propia capa de controller, DTO, mapper, entidad, repositorio y servicio.",
            "Frontend en Next.js con arquitectura feature-based, tablas responsivas que cambian a tarjetas en móvil sin usar useMediaQuery (para evitar errores de hidratación).",
            "Autenticación JWT con refresh token rotativo, blacklist en Redis y control de acceso por permisos granulares (no solo por rol).",
            "Reglas de negocio reales: bloqueo de sobreventa concurrente en facturación, choque de horarios para cirugías, doble admisión en hospitalización, y descuento de stock al aplicar vacunas o desparasitantes.",
            "Despliegue containerizado con Docker Compose (backend, frontend, PostgreSQL y Redis) detrás de Nginx como reverse proxy con TLS.",
            "Pruebas unitarias y de controladores (JUnit 5, Mockito, MockMvc y AssertJ) priorizadas por riesgo: choques de horario, descuento de stock FEFO, sobreventa, tokens revocados y protección de roles del sistema.",
            "Integración continua con GitHub Actions que ejecuta la suite del backend en cada push y pull request, y recibos de venta en PDF generados con OpenPDF.",
        ],
        tags: ["Next.js", "Spring Boot", "Proyecto Personal"],
        techStack: ["nextjs", "mui", "java", "springboot", "postgres", "redis", "docker", "nginx", "github"],
        metric: "Desarrollo Full-Stack & Control de Roles (RBAC)",
        gradient: "#ffffff",
        githubUrl: "https://github.com/jesuspaz3000/veterinary-clinic.git",
        logo: "/logo/logo-gestion-veterinaria.png",
        noGrid: true,
        logoFullSize: true,
        videoUrl: "https://youtu.be/-p5Mg1HZIcU",
        architectureImage: {
            src: "/image/gestion-veterinaria/veterinaria-diagrama-dbml.png",
            alt: "Diagrama de base de datos DBML - Sistema de Gestión de Veterinarias",
            caption: "Esquema de base de datos relacional diseñado en DBML, base del backend en Spring Boot."
        },
        screenshots: [
            {
                src: "/image/gestion-veterinaria/login.png",
                alt: "Pantalla de inicio de sesión de VetGest",
                caption: "Inicio de sesión con JWT y modo claro/oscuro",
            },
            {
                src: "/image/gestion-veterinaria/dashboard.png",
                alt: "Dashboard con KPIs y gráficos de VetGest",
                caption: "Dashboard con métricas y gráficos en tiempo real",
            },
            {
                src: "/image/gestion-veterinaria/dashboard-oscuro.png",
                alt: "Dashboard de VetGest en modo oscuro",
                caption: "Dashboard en modo oscuro",
            },
            {
                src: "/image/gestion-veterinaria/agenda-citas.png",
                alt: "Agenda semanal de citas de VetGest",
                caption: "Agenda semanal de citas por veterinario",
            },
            {
                src: "/image/gestion-veterinaria/horarios.png",
                alt: "Horarios semanales del personal en VetGest",
                caption: "Horarios semanales del personal",
            },
            {
                src: "/image/gestion-veterinaria/historial-clinico.png",
                alt: "Historial clínico unificado de una mascota en VetGest",
                caption: "Historial clínico unificado por mascota",
            },
            {
                src: "/image/gestion-veterinaria/vacunaciones.png",
                alt: "Control de vacunación en VetGest",
                caption: "Vacunación con lotes y próximas dosis",
            },
            {
                src: "/image/gestion-veterinaria/cirugias.png",
                alt: "Módulo de cirugías de VetGest",
                caption: "Cirugías con cirujano, asistente y duración",
            },
            {
                src: "/image/gestion-veterinaria/modulo-ventas.png",
                alt: "Módulo de ventas / facturación de VetGest",
                caption: "Ventas y facturación tipo POS",
            },
            {
                src: "/image/gestion-veterinaria/recibo-pdf.png",
                alt: "Boleta de venta en PDF generada por VetGest",
                caption: "Boleta de venta en PDF generada con OpenPDF",
            },
            {
                src: "/image/gestion-veterinaria/kardex.png",
                alt: "Kardex de movimientos de inventario de VetGest",
                caption: "Kardex de movimientos de inventario",
            },
            {
                src: "/image/gestion-veterinaria/hospitalizacion.png",
                alt: "Módulo de hospitalización de VetGest",
                caption: "Control de hospitalización y evoluciones clínicas",
            },
            {
                src: "/image/gestion-veterinaria/formulario-creacion.png",
                alt: "Formulario de creación de producto en VetGest",
                caption: "Formulario de creación con presentaciones dinámicas",
            },
            {
                src: "/image/gestion-veterinaria/usuarios.png",
                alt: "Gestión de usuarios en VetGest",
                caption: "Usuarios del sistema y sus roles",
            },
            {
                src: "/image/gestion-veterinaria/roles.png",
                alt: "Gestión de roles en VetGest",
                caption: "Gestión de roles del sistema",
            },
            {
                src: "/image/gestion-veterinaria/permisos.png",
                alt: "Matriz de permisos granulares en VetGest",
                caption: "Permisos granulares por rol (RBAC)",
            },
            {
                src: "/image/gestion-veterinaria/responsive.png",
                alt: "Vista responsive en móvil de una tabla de VetGest",
                caption: "Tablas responsivas: tarjetas en móvil",
            },
            {
                src: "/image/gestion-veterinaria/swagger.png",
                alt: "Documentación Swagger de la API de VetGest",
                caption: "API REST documentada con Swagger (OpenAPI 3.1)",
            },
        ],
    },
    {
        slug: "tienda-ecommerce",
        name: "Administrador de Tienda / E-commerce",
        type: "full-stack",
        category: "Full stack",
        description: "Panel administrativo comercial que automatiza el control de stock, cierres de caja diaria y la generación de reportes de ventas integrados con gráficos interactivos.",
        longDescription: [
            "Sistema full-stack para administrar una tienda de ropa (Jhemar): catálogo con variantes por color y talla, ventas tipo punto de venta, caja por sesión, reportes y control de accesos.",
            "Cada venta se registra contra una caja física con su propia sesión: monto inicial, ventas, gastos y cierre con cuadre. El dashboard resume ventas, ingresos, egresos, ganancia neta y margen por rango de fechas, y el sistema avisa automáticamente cuando una variante queda con stock bajo o sin stock.",
            "El backend es una API REST en Spring Boot con Spring Security y JWT; el frontend es un panel en Next.js con Material UI, modo claro/oscuro y vistas adaptadas a móvil.",
        ],
        highlights: [
            "Catálogo con variantes por color y talla, SKU, stock mínimo, fotos por variante e historial de movimientos de inventario.",
            "Punto de venta con búsqueda por producto o SKU, precio editable por línea y validación de stock disponible.",
            "Caja por sesión con apertura, gastos, cierre y cuadre (diferencia entre saldo del sistema y monto contado).",
            "Reportes de cajas y de productos/stock con filtros y exportación a PDF generada con OpenPDF.",
            "Impresión directa de tickets en impresora térmica (ESC/POS por TCP/IP) con respaldo en recibo PDF.",
            "Autenticación JWT con cookies HttpOnly, revocación de sesión con lista negra en Redis y permisos granulares por rol (RBAC).",
        ],
        tags: ["Next.js", "Spring Boot", "PostgreSQL"],
        techStack: ["nextjs", "react", "mui", "java", "springboot", "postgres", "redis", "docker"],
        metric: "Full-Stack: JWT, PostgreSQL & Redis",
        gradient: "#ffffff",
        githubUrl: "https://github.com/jesuspaz3000/fullstack-ecommerce-app.git",
        logo: "/logo/logo-jhemar.png",
        logoFullSize: true,
        noGrid: true,
        architectureImage: {
            src: "/image/tienda-ecommerce/tienda-diagrama-db.png",
            alt: "Diagrama entidad-relación de la base de datos de la tienda",
            caption: "Modelo de datos en PostgreSQL: 22 tablas para catálogo con variantes, ventas, caja por sesión, inventario y control de accesos.",
        },
        screenshots: [
            {
                src: "/image/tienda-ecommerce/login.png",
                alt: "Pantalla de inicio de sesión del panel de la tienda",
                caption: "Inicio de sesión con JWT en cookies HttpOnly",
            },
            {
                src: "/image/tienda-ecommerce/dashboard.png",
                alt: "Dashboard con KPIs y gráfico financiero de la tienda",
                caption: "Dashboard con ventas, ingresos, egresos y ganancia neta",
            },
            {
                src: "/image/tienda-ecommerce/dashboard-claro.png",
                alt: "Dashboard de la tienda en modo claro",
                caption: "Dashboard en modo claro",
            },
            {
                src: "/image/tienda-ecommerce/productos.png",
                alt: "Listado de productos con variantes y stock disponible",
                caption: "Catálogo de productos con variantes y stock",
            },
            {
                src: "/image/tienda-ecommerce/detalle-producto.png",
                alt: "Detalle de producto con precios, margen y variantes",
                caption: "Detalle de producto: margen, variantes por color/talla e historial",
            },
            {
                src: "/image/tienda-ecommerce/categorias.png",
                alt: "Gestión de categorías con productos, variantes y stock total",
                caption: "Categorías con conteo de productos, variantes y stock",
            },
            {
                src: "/image/tienda-ecommerce/caja.png",
                alt: "Sesión de caja abierta con saldo, ventas y egresos",
                caption: "Caja por sesión: monto inicial, ventas, egresos y saldo",
            },
            {
                src: "/image/tienda-ecommerce/nueva-venta.png",
                alt: "Formulario de nueva venta con búsqueda de variantes por SKU",
                caption: "Punto de venta con búsqueda por producto o SKU",
            },
            {
                src: "/image/tienda-ecommerce/reporte-caja.png",
                alt: "Reporte del historial de sesiones de caja",
                caption: "Historial de cajas con cuadre y exportación a PDF",
            },
            {
                src: "/image/tienda-ecommerce/reporte-stock.png",
                alt: "Reporte de productos y stock con filtros",
                caption: "Reporte de productos y stock con filtros y PDF",
            },
            {
                src: "/image/tienda-ecommerce/notificaciones.png",
                alt: "Notificaciones de stock bajo y sin stock",
                caption: "Alertas automáticas de stock bajo y sin stock",
            },
            {
                src: "/image/tienda-ecommerce/usuarios.png",
                alt: "Gestión de usuarios del sistema",
                caption: "Usuarios del sistema y sus roles",
            },
            {
                src: "/image/tienda-ecommerce/roles-permisos.png",
                alt: "Edición de un rol con sus permisos agrupados",
                caption: "Roles con permisos granulares (RBAC)",
            },
            {
                src: "/image/tienda-ecommerce/configuracion-tienda.png",
                alt: "Configuración de los datos de la tienda",
                caption: "Datos de la tienda usados en los recibos PDF",
            },
            {
                src: "/image/tienda-ecommerce/impresora.png",
                alt: "Configuración de impresora térmica",
                caption: "Impresión directa a ticketera por TCP/IP o PDF",
            },
            {
                src: "/image/tienda-ecommerce/responsive.png",
                alt: "Vista responsive en móvil del listado de productos",
                caption: "Tablas responsivas: tarjetas en móvil",
            },
        ],
    },
    {
        slug: "sedapar-pagos",
        name: "Sistema de Gestión de Pagos",
        type: "ui",
        category: "Frontend",
        description: "Desarrollo frontend de una plataforma web para la gestión de recaudación de servicios públicos, realizada a través de la consultora Beryllium para su cliente final en el sector de saneamiento.",
        tags: ["Next.js", "Material UI", "Gestión"],
        techStack: ["nextjs", "mui"],
        metric: "UI & Flujos de Recaudación",
        gradient: "#ffffff",
        logo: "/logo/logo-sedapar.png",
        logoFullSize: true,
        noGrid: true,
        isPrivate: true,
        hasDetailPage: false,
    },
    {
        slug: "molinos-migracion",
        name: "Migración Gestión de Molinos",
        type: "ui",
        category: "Frontend",
        description: "Modernización y refactorización frontend de un sistema heredado de control y monitoreo de producción, desarrollada a través de la consultora Beryllium para su cliente final en el sector agroindustrial.",
        tags: ["Vue.js", "Next.js", "Migración"],
        techStack: ["vuejs", "nextjs"],
        metric: "Migración Vue 2 a Next.js (Rendimiento)",
        gradient: "#006400",
        logo: "/logo/logo-molinos.png",
        logoFullSize: true,
        noGrid: true,
        isPrivate: true,
        hasDetailPage: false,
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}
