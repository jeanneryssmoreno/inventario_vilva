# Micro tareas Frontend - Control Inventario VILVA

> Objetivo: avanzar de forma incremental y ordenada, siempre con una tarea pequeña y clara.

---

## Fase 0 – Preparación ✅

- [x] Verificar que el backend esté corriendo correctamente (endpoints de empresas, sedes, almacenes, equipos, marcas, tipos de equipo).
- [x] Definir librería de formularios (por ejemplo, React Hook Form).
- [x] Definir librería principal para estado de datos de servidor (React Query o RTK Query).

---

## Fase 1 – Setup del proyecto ✅

- [x] Inicializar proyecto con Vite: React + TypeScript en la carpeta `frontend`.
- [x] Instalar y configurar MUI (Material UI) + íconos.
- [x] Instalar react-router-dom.
- [x] Instalar cliente HTTP (Axios o uso de fetch nativo con wrapper propio).
- [x] Crear estructura básica de carpetas: `src/modules`, `src/components/common`, `src/services`, `src/store`, `src/hooks`, `src/types`, `src/utils`.
- [/] Configurar tema de MUI (colores principales, tipografía base).
- [x] Configurar layout base: MainLayout con AppBar (TopBar) y Sidebar.

---

## Fase 2 – Rutas y layout ✅

- [x] Crear archivo de definición de rutas en `src/routes/index.tsx`.
- [x] Configurar BrowserRouter en `main.tsx`.
- [x] Implementar MainLayout envolviendo las rutas principales.
- [x] Agregar rutas vacías (solo skeleton) para:
  - [x] `/empresas`
  - [x] `/empresas/:empresaId/centros` (sedes)
  - [x] `/empresas/:empresaId/centros/:sedeId/almacenes`
  - [x] `/empresas/:empresaId/centros/:sedeId/almacenes/:almacenId/equipos`
- [x] Crear Sidebar con enlaces a las rutas principales (Empresas, futuras secciones).
- [/] Agregar breadcrumbs básicos (Empresa → Sede → Almacén → Equipos) en TopBar.

---

## Fase 3 – Servicios de API ⚠️

- [x] Crear `src/services/apiClient.ts` con configuración base (URL del backend, interceptores si se necesitan).
- [x] Crear `empresasService` con métodos: `getEmpresas`, `getEmpresaById`, `createEmpresa`, `updateEmpresa`, `toggleEmpresaActiva`.
- [x] Crear `sedesService` con métodos básicos de CRUD.
- [x] Crear `almacenesService` con métodos básicos de CRUD.
- [x] Crear `equiposService` con métodos: listar por almacén, obtener por id, crear, actualizar, eliminar.
- [ ] Crear `marcasService` y `tiposEquiposService` para catálogos.
- [/] Probar cada servicio con una llamada simple (por ejemplo, desde un hook o un botón temporal).

---

## Fase 4 – Estado global

- [ ] Crear estructura inicial en `src/store` (según librería elegida).
- [ ] Definir estado global para empresa seleccionada.
- [ ] Definir estado global para sede seleccionada.
- [ ] Definir estado global para almacén seleccionado.
- [ ] Definir almacenamiento de filtros activos de equipos.
- [ ] Definir manejo global de notificaciones (snackbar) y diálogos de confirmación.

---

## Fase 5 – Módulo Empresas ⚠️

- [x] Crear módulo `src/modules/empresas` con subcarpetas `pages` y `components`.
- [/] Implementar `EmpresasListPage`:
  - [ ] Layout con título y botón "Nueva empresa".
  - [ ] Tabla (MUI DataGrid/Table) para mostrar listado de empresas.
  - [ ] Acciones por fila: Editar, Ver sedes, Activar/Desactivar.
  - [ ] Manejo de estados loading/error/success usando el servicio de empresas.
- [ ] Implementar componente `EmpresaTable` sobre DataGrid reutilizable.
- [ ] Implementar formulario de empresa (`EmpresaForm` + `EmpresaFormPage` o diálogo):
  - [ ] Campos básicos (nombre, identificador, estado, etc.).
  - [ ] Validaciones mínimas.
  - [ ] Integración con create/update.
- [ ] Conectar acción "Ver sedes" con navegación a `/empresas/:empresaId/centros`.

---

## Fase 6 – Módulo Sedes y Almacenes ⚠️

- [x] Crear módulo `src/modules/sedes` y `src/modules/almacenes` con `pages` y `components`.

### Sedes

- [/] Implementar `SedesListPage` para una empresa:
  - [ ] Mostrar datos de la empresa seleccionada.
  - [ ] Lista/tabla de sedes.
  - [ ] Botón "Nueva sede".
  - [ ] Acciones: editar, desactivar.
- [ ] Implementar `SedeTable` y `SedeForm` reutilizando componentes comunes.

### Almacenes

- [/] Implementar `AlmacenesListPage` para una sede:
  - [ ] Mostrar datos de empresa y sede seleccionadas.
  - [ ] Tabla de almacenes.
  - [ ] Botón "Nuevo almacén".
  - [ ] Acciones: editar, desactivar, "Ver equipos".
  - [ ] **Mostrar departamento heredado de la sede en la tabla.**
- [ ] Implementar `AlmacenTable` y `AlmacenForm`.
  - [ ] **El formulario debe recibir `sede_id` de la URL automáticamente.**
  - [ ] **Mostrar el departamento de la sede como campo de solo lectura.**
- [ ] Conectar "Ver equipos" con navegación a `/empresas/:empresaId/centros/:sedeId/almacenes/:almacenId/equipos`.

---

## Fase 7 – Módulo Equipos ⚠️

- [x] Crear módulo `src/modules/equipos` con `pages` y `components`.

### Listado de equipos

- [/] Implementar `EquiposListPage`:
  - [ ] Encabezado con empresa/sede/almacén seleccionados.
  - [ ] Componentes de filtro (`EquipoFilters`) para: departamento, usuario, host, IP, número de activo, marca, tipo de equipo.
  - [ ] Tabla `EquipoTable` con columnas: departamento, usuario, host, IP, usuario PC, número de activo, equipo, marca, modelo, serial, SO.
  - [ ] Paginación y ordenamiento por columnas.
  - [ ] Acciones por fila: Ver detalle, Editar, Eliminar.
  - [ ] Botón "Nuevo equipo".

### Detalle de equipo

- [ ] Implementar `EquipoDetailPage`:
  - [ ] Mostrar de forma clara los datos administrativos y las especificaciones técnicas.
  - [ ] Botón para editar.
  - [ ] Botón para volver al listado.

### Formulario de equipo

- [/] Implementar `EquipoForm` y `EquipoFormPage` para crear/editar:
  - [ ] Sección Información principal: departamento, usuario, host, IP.
  - [ ] Sección Información administrativa: usuario PC, número de activo, equipo, marca, modelo, serial.
  - [ ] Sección Especificaciones técnicas: procesador, RAM, disco, sistema operativo.
  - [ ] Validaciones mínimas (campos obligatorios, formato IP, longitudes máximas).
  - [ ] Botones Guardar/Cancelar con `FormActions`.
  - [ ] Integración con servicios de API para crear/actualizar.

---

## Fase 8 – Componentes comunes y UX ⚠️

- [x] Implementar `MainLayout` con Sidebar y TopBar.
- [ ] Implementar `DataTable` genérico para reutilizar en todas las tablas.
- [ ] Implementar `TextFieldController` y `SelectController` (si se usa React Hook Form).
- [ ] Implementar `ConfirmDialog` para eliminaciones.
- [ ] Implementar `AppSnackbar` para notificaciones globales.
- [ ] Afinar diseño responsive (revisión en resoluciones típicas desktop y tablet).

---

## Fase 9 – Mejoras futuras

- [ ] Agregar autenticación básica (login) y protección de rutas.
- [ ] Agregar roles (administrador, técnico, solo lectura).
- [ ] Agregar exportación de equipos a Excel/CSV.
- [ ] Agregar dashboard con métricas (equipos por sede, por marca, por SO, etc.).
- [ ] Implementar internacionalización (i18n) si se requiere en el futuro.
