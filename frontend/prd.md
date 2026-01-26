# PRD - Frontend Sistema de Control de Inventario VILVA

## 1. Objetivo del sistema

Construir una aplicación web para gestionar el inventario de equipos de cómputo de la organización, organizada jerárquicamente por **Empresas → Sedes → Almacenes → Equipos**, permitiendo el registro, consulta y mantenimiento de la información técnica y administrativa de cada equipo.

El frontend debe ser **modular**, **escalable** y fácil de mantener, siguiendo buenas prácticas de arquitectura en React, integrándose con el backend existente (Node + Prisma) mediante APIs REST.

---

## 2. Alcance del frontend (MVP)

1. **Gestión de Empresas**
   - Listado de empresas (vista inicial de la app).
   - Creación, edición y desactivación/activación de empresas.
   - Selección de una empresa para navegar a sus sedes y almacenes.

2. **Gestión de Sedes y Almacenes**
   - Dentro de una empresa seleccionada:
     - Listado de sedes.
     - Creación/edición de sedes.
     - Listado de almacenes por sede.
     - Creación/edición de almacenes.
   - Navegación Empresa → Sede → Almacén.

3. **Gestión de Equipos**
   - Listado de equipos por almacén.
   - Formulario para **crear, editar, ver detalle y eliminar** equipos.
   - Búsqueda y filtros por campos principales (departamento, usuario, host, IP, número de activo, etc.).

4. **Integración con backend**
   - Consumo de endpoints existentes para empresas, sedes, almacenes, equipos, marcas, tipos de equipos, empleados/usuarios.
   - Manejo de estados de carga, éxito y error (loading, success, error) en UI.

5. **Base para características futuras** (no MVP, pero contempladas)
   - Autenticación y autorización (roles: administrador, técnico, consulta).
   - Exportación de datos (Excel/CSV/PDF).
   - Dashboard con métricas básicas (equipos por sede, por marca, por SO, etc.).

---

## 3. Stack tecnológico y lineamientos

1. **Framework**: React + TypeScript.
2. **Herramienta de empaquetado**: Vite (o similar) para desarrollo rápido.
3. **UI Library**: MUI (Material UI) para componentes visuales y sistema de diseño.
4. **Ruteo**: `react-router-dom` para la navegación entre vistas.
5. **Estado global**:
   - Manejo de **estado de servidor (datos de API)** con una solución tipo React Query o RTK Query (a definir al iniciar el proyecto).
   - Manejo de **estado de UI/global** (filtros, selección de empresa/sede/almacén, diálogos abiertos, etc.) con Context API + reducer o una librería ligera (p.ej. Zustand).
6. **Llamadas a API**: cliente HTTP (fetch o Axios) centralizado en una capa de servicios.
7. **Estilo y diseño**:
   - Layout responsive (desktop-first, con soporte mínimo para tablet).
   - Tema MUI personalizado con colores de la organización.
   - Uso consistente de tipografía, espaciados y componentes MUI (AppBar, Drawer, DataGrid, Dialog, TextField, Select, etc.).

---

## 4. Arquitectura de frontend (alto nivel)

Estructura propuesta de carpetas (orientativa):

```txt
src/
  main.tsx
  App.tsx
  routes/
    index.tsx           // Definición de rutas principales
  modules/
    empresas/
      pages/
        EmpresasListPage.tsx
        EmpresaFormPage.tsx
      components/
        EmpresaTable.tsx
        EmpresaForm.tsx
    sedes/
      pages/
        SedesListPage.tsx
        SedeFormPage.tsx
      components/
        SedeTable.tsx
        SedeForm.tsx
    almacenes/
      pages/
        AlmacenesListPage.tsx
        AlmacenFormPage.tsx
      components/
        AlmacenTable.tsx
        AlmacenForm.tsx
    equipos/
      pages/
        EquiposListPage.tsx
        EquipoDetailPage.tsx
        EquipoFormPage.tsx
      components/
        EquipoTable.tsx
        EquipoFilters.tsx
        EquipoForm.tsx
  components/common/
    Layout/
      MainLayout.tsx
      Sidebar.tsx
      TopBar.tsx
    Table/
      DataTable.tsx
    Form/
      FormActions.tsx
      ConfirmDialog.tsx
      TextFieldController.tsx
  services/
    apiClient.ts        // configuración axios/fetch
    empresasService.ts
    sedesService.ts
    almacenesService.ts
    equiposService.ts
    marcasService.ts
    tiposEquiposService.ts
  store/                // estado global (según lib elegida)
  hooks/
  types/
  utils/
```

Principios:

- **Modularidad**: cada dominio (empresas, sedes, almacenes, equipos) vive en su propio módulo.
- **Reutilización**: tablas, formularios base y diálogos son componentes comunes.
- **Separación de capas**: UI (componentes), lógica de negocio (hooks/servicios), acceso a datos (services).

---

## 5. Navegación y rutas

Se utilizará `react-router-dom` con un layout principal que contiene el menú lateral y el contenido.

### 5.1. Mapa de rutas (inicial)

- `/` → Redirección a `/empresas`.
- `/empresas` → Listado de empresas.
- `/empresas/nueva` → Crear empresa.
- `/empresas/:empresaId/editar` → Editar empresa.
- `/empresas/:empresaId/sedes` → Listado de sedes de la empresa.
- `/empresas/:empresaId/sedes/nueva` → Crear sede.
- `/empresas/:empresaId/sedes/:sedeId/editar` → Editar sede.
- `/empresas/:empresaId/sedes/:sedeId/almacenes` → Listado de almacenes de la sede.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/nuevo` → Crear almacén.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/editar` → Editar almacén.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/equipos` → Listado de equipos del almacén.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/equipos/nuevo` → Crear equipo.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/equipos/:equipoId` → Detalle de equipo.
- `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/equipos/:equipoId/editar` → Editar equipo.

Se podrán añadir rutas adicionales en el futuro (por ejemplo, reportes, dashboard, administración, etc.).

---

## 6. Vistas y requerimientos funcionales

### 6.1. Vista inicial: Empresas

**Objetivo**: Mostrar el listado de empresas y permitir su gestión básica.

Elementos principales:

- Tabla de empresas (MUI DataGrid o Table) con columnas como:
  - Nombre de la empresa.
  - RUC / NIT / Identificador.
  - Estado (activa/inactiva).
  - Fecha de creación / última actualización.
- Barra de acciones:
  - Botón "Nueva empresa" (abre formulario en página o diálogo).
  - Búsqueda por nombre o identificador.
- Acciones por fila:
  - Editar.
  - Ver sedes.
  - Activar/Desactivar (soft delete o cambio de estado, según backend).

Comportamiento:

- Al hacer clic en "Ver sedes", navegar a `/empresas/:empresaId/sedes`.
- Al crear/editar una empresa, refrescar la tabla o actualizar el estado local.

---

### 6.2. Vista de Sedes y Almacenes

**Objetivo**: Gestionar sedes y almacenes de una empresa específica.

Diseño sugerido:

- Encabezado con información de la empresa seleccionada.
- Layout en dos secciones principales:
  - Panel izquierdo: listado de sedes de la empresa.
  - Panel derecho: listado de almacenes de la sede seleccionada.

Panel de sedes:

- Lista o tabla con sedes (nombre, ciudad, estado).
- Botón "Nueva sede".
- Acciones: editar, desactivar.

Panel de almacenes:

- Tabla con almacenes (nombre, código, descripción, estado).
- Botón "Nuevo almacén".
- Acciones: editar, desactivar.
- Acción "Ver equipos" que navega a `/empresas/:empresaId/sedes/:sedeId/almacenes/:almacenId/equipos`.

---

### 6.3. Vista de Equipos por Almacén

**Objetivo**: Mostrar y gestionar los equipos de un almacén.

Elementos principales:

- Encabezado con: Empresa / Sede / Almacén seleccionados.
- Filtros principales (en una barra superior o lateral):
  - Departamento.
  - Usuario.
  - Host.
  - IP.
  - Número de Activo.
  - Marca.
  - Tipo de equipo.
- Tabla de equipos con columnas:
  - Departamento.
  - Usuario.
  - Host.
  - IP.
  - Usuario PC.
  - Número de Activo #.
  - Equipo (tipo de equipo).
  - Marca.
  - Modelo.
  - Serial.
  - Sistema Operativo.
  - Acciones (ver detalle, editar, eliminar).
- Paginación y ordenamiento por columnas.
- Botón "Nuevo equipo".

Comportamiento:

- Filtros deben aplicarse sin recargar la página completa (idealmente con debounce al escribir).
- Las columnas deben permitir ordenamiento (asc/desc) en campos clave.
- Botón "Ver" abre Vista Detalle de Equipo.

---

### 6.4. Formulario de Equipo

**Objetivo**: Registrar y actualizar la información de un equipo.

#### 6.4.1. Campos del equipo

Divididos en secciones para mejor UX (usando componentes MUI como `Accordion` o `Card`):

1. **Información principal**
   - Departamento (texto o selección desde catálogo si existe en backend).
   - Usuario (texto o relación con empleados, según backend).
   - Host (texto, requerido).
   - IP (texto, validación de formato IPv4/IPv6 básica).

2. **Información administrativa**
   - Usuario PC.
   - Número de Activo #.
   - Equipo (tipo de equipo, selector desde catálogo `tipos_de_equipos`).
   - Marca (selector desde catálogo `marcas`).
   - Modelo (texto).
   - Serial (texto).

3. **Especificaciones técnicas**
   - Procesador (texto).
   - RAM (texto o número + unidad, ej. 16 GB).
   - Disco (texto o número + unidad, ej. 512 GB SSD).
   - Sistema Operativo (selector o texto, ej. Windows 10, Windows 11, Linux, etc.).

4. **Metadatos (opcional / futuro)**
   - Fecha de compra.
   - Proveedor.
   - Estado del equipo (operativo, en reparación, dado de baja).

#### 6.4.2. Validaciones mínimas

- Campos obligatorios: al menos Host, IP, Tipo de equipo, Marca, Modelo, Serial, Sistema Operativo (a ajustar según reglas del negocio).
- Validación de formato IP.
- Longitudes máximas razonables para textos (ej. 100–150 caracteres).

#### 6.4.3. UX del formulario

- Usar layout de formulario en dos columnas en escritorio, una columna en pantallas más pequeñas.
- Botones estándar en pie de formulario:
  - Guardar.
  - Cancelar.
- Mostrar mensajes de error claros bajo cada campo usando componentes de MUI.
- Al guardar exitosamente:
  - Mostrar notificación (snackbar) de éxito.
  - Redirigir al listado de equipos o permanecer en el formulario según acción (crear vs editar).

---

## 7. Componentes reutilizables (MUI)

Objetivo: maximizar reutilización y consistencia visual.

- **Layout principal**
  - `MainLayout`: envuelve todas las páginas autenticadas.
  - `TopBar`: AppBar con título, breadcrumbs y acciones globales.
  - `Sidebar`: menú de navegación (Empresas, Sedes, Almacenes, Equipos, Configuración futura).

- **Tablas**
  - `DataTable`: envoltorio de MUI DataGrid/Table con configuración estándar (paginación, mensajes vacíos, loading, etc.).
  - `EmpresaTable`, `SedeTable`, `AlmacenTable`, `EquipoTable` construidas sobre `DataTable`.

- **Formularios**
  - `TextFieldController`, `SelectController`: componentes controlados conectados con la librería de formularios elegida (p.ej. React Hook Form) para reducir código repetido.
  - `FormActions`: barra de botones Guardar/Cancelar con estilo unificado.

- **Diálogos y feedback**
  - `ConfirmDialog`: para confirmaciones de eliminación o cambios críticos.
  - `AppSnackbar`: manejo centralizado de notificaciones globales.

---

## 8. Integración con APIs

### 8.1. Capa de servicios

Se definirá una capa de servicios para aislar las llamadas HTTP del resto de la app.

Ejemplos (no exhaustivo):

- `empresasService`:
  - `getEmpresas()`
  - `getEmpresaById(id)`
  - `createEmpresa(data)`
  - `updateEmpresa(id, data)`
  - `toggleEmpresaActiva(id)`

- `sedesService`, `almacenesService`, `equiposService`, `marcasService`, `tiposEquiposService` con métodos equivalentes según endpoints disponibles.

### 8.2. Manejo de estados de red

- Cada vista mostrará:
  - Indicador de carga (spinner, skeleton) mientras se consulta la API.
  - Mensaje claro de error y opción de reintentar en caso de fallo.
  - Datos refrescados después de crear/editar/eliminar un registro.

---

## 9. Estado global

Requerimientos de estado global (no exhaustivo):

- Empresa seleccionada.
- Sede seleccionada.
- Almacén seleccionado.
- Filtros activos en listado de equipos.
- Estado de diálogos/modales globales (confirmaciones, notificaciones).

Lineamientos:

- Evitar sobrecargar el estado global con detalles que pueden vivir localmente en componentes.
- Usar una solución ligera y tipada en TypeScript.

---

## 10. No-funcionales y buenas prácticas

- **Performance**:
  - Lazy loading de rutas/páginas pesadas (code splitting) cuando haga sentido.
  - Uso de paginación en tablas para evitar cargar grandes volúmenes de datos.

- **Mantenibilidad**:
  - Código tipado con TypeScript.
  - Reutilización de componentes comunes.
  - Convenciones claras de nombres y estructura de carpetas.

- **Accesibilidad**:
  - Uso de componentes MUI siguiendo buenas prácticas de accesibilidad (roles, labels, foco correcto).
  - Contraste adecuado en colores.

- **Internacionalización (futuro)**:
  - Textos en español inicialmente, con posibilidad de extraerlos a un sistema de i18n posteriormente.

---

## 11. Próximos pasos

1. Validar y ajustar este PRD según reglas específicas del negocio (campos obligatorios, flujos especiales, restricciones).
2. Definir exactamente la librería de estado global (React Query/RTK Query/Zustand) y formularios (React Hook Form u otra).
3. Inicializar el proyecto de frontend (Vite + React + TS + MUI + react-router-dom).
4. Implementar la navegación básica y el layout principal.
5. Implementar iterativamente las vistas en este orden:
   - Empresas.
   - Sedes y almacenes.
   - Equipos (listado, filtros, detalle, formulario).
