-- CreateTable
CREATE TABLE "empresas" (
    "id_empresa" BIGSERIAL NOT NULL,
    "codigo_empresa" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "razon_social" TEXT,
    "nit" TEXT,
    "telefono" TEXT,
    "email" TEXT,
    "direccion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "fecha_creacion" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "empresas_pkey" PRIMARY KEY ("id_empresa")
);

-- CreateTable
CREATE TABLE "empleados" (
    "id_empleados" BIGSERIAL NOT NULL,
    "nombre_completo" TEXT NOT NULL,
    "cedula" TEXT NOT NULL,

    CONSTRAINT "empleados_pkey" PRIMARY KEY ("id_empleados")
);

-- CreateTable
CREATE TABLE "equipos" (
    "id_equipos" UUID NOT NULL DEFAULT gen_random_uuid(),
    "tipo_id" BIGINT,
    "marca_id" BIGINT,
    "sede_id" BIGINT,
    "empleado_id" BIGINT,
    "modelo" TEXT,
    "serial" TEXT NOT NULL,
    "numero_activo" TEXT,
    "hostname" TEXT,
    "ip_address" TEXT,
    "tipo_ip" TEXT DEFAULT 'N/A',
    "estado" TEXT DEFAULT 'Operativo',
    "observaciones" TEXT,
    "fecha_compra" DATE,
    "fecha_registro" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "fecha_ultima_actualizacion" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "almacen_id" BIGINT,

    CONSTRAINT "equipos_pkey" PRIMARY KEY ("id_equipos")
);

-- CreateTable
CREATE TABLE "marcas" (
    "id_marca" BIGSERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "marcas_pkey" PRIMARY KEY ("id_marca")
);

-- CreateTable
CREATE TABLE "sedes" (
    "id_sedes" BIGSERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "departamento" TEXT NOT NULL,
    "localidad" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "codigo_sede" TEXT,
    "direccion" TEXT,
    "empresa_id" BIGINT,
    "fecha_creacion" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "telefono" TEXT,

    CONSTRAINT "sedes_pkey" PRIMARY KEY ("id_sedes")
);

-- CreateTable
CREATE TABLE "almacenes" (
    "id_almacen" BIGSERIAL NOT NULL,
    "sede_id" BIGINT NOT NULL,
    "departamento" TEXT NOT NULL,
    "codigo_almacen" TEXT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "capacidad" DECIMAL(10,2),
    "unidad_medida" TEXT,
    "responsable" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "fecha_creacion" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "almacenes_pkey" PRIMARY KEY ("id_almacen")
);

-- CreateTable
CREATE TABLE "tipos_de_equipos" (
    "id_tipos_equipos" BIGSERIAL NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "tipos_de_equipos_pkey" PRIMARY KEY ("id_tipos_equipos")
);

-- CreateIndex
CREATE UNIQUE INDEX "empresas_codigo_empresa_key" ON "empresas"("codigo_empresa");

-- CreateIndex
CREATE UNIQUE INDEX "empresas_nit_key" ON "empresas"("nit");

-- CreateIndex
CREATE INDEX "idx_empresas_codigo" ON "empresas"("codigo_empresa");

-- CreateIndex
CREATE INDEX "idx_empresas_activo" ON "empresas"("activo");

-- CreateIndex
CREATE UNIQUE INDEX "empleados_cedula_key" ON "empleados"("cedula");

-- CreateIndex
CREATE INDEX "idx_empleados_cedula" ON "empleados"("cedula");

-- CreateIndex
CREATE UNIQUE INDEX "equipos_serial_key" ON "equipos"("serial");

-- CreateIndex
CREATE UNIQUE INDEX "equipos_numero_activo_key" ON "equipos"("numero_activo");

-- CreateIndex
CREATE UNIQUE INDEX "equipos_hostname_key" ON "equipos"("hostname");

-- CreateIndex
CREATE INDEX "idx_equipos_empleado" ON "equipos"("empleado_id");

-- CreateIndex
CREATE INDEX "idx_equipos_hostname" ON "equipos"("hostname");

-- CreateIndex
CREATE INDEX "idx_equipos_marca" ON "equipos"("marca_id");

-- CreateIndex
CREATE INDEX "idx_equipos_sede" ON "equipos"("sede_id");

-- CreateIndex
CREATE INDEX "idx_equipos_almacen" ON "equipos"("almacen_id");

-- CreateIndex
CREATE INDEX "idx_equipos_serial" ON "equipos"("serial");

-- CreateIndex
CREATE INDEX "idx_equipos_tipo" ON "equipos"("tipo_id");

-- CreateIndex
CREATE UNIQUE INDEX "marcas_nombre_key" ON "marcas"("nombre");

-- CreateIndex
CREATE INDEX "idx_sedes_empresa" ON "sedes"("empresa_id");

-- CreateIndex
CREATE INDEX "idx_sedes_departamento" ON "sedes"("departamento");

-- CreateIndex
CREATE INDEX "idx_almacenes_sede" ON "almacenes"("sede_id");

-- CreateIndex
CREATE INDEX "idx_almacenes_departamento" ON "almacenes"("departamento");

-- CreateIndex
CREATE UNIQUE INDEX "tipos_de_equipos_nombre_key" ON "tipos_de_equipos"("nombre");

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_almacen_id_fkey" FOREIGN KEY ("almacen_id") REFERENCES "almacenes"("id_almacen") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_empleado_id_fkey" FOREIGN KEY ("empleado_id") REFERENCES "empleados"("id_empleados") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_marca_id_fkey" FOREIGN KEY ("marca_id") REFERENCES "marcas"("id_marca") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_sede_id_fkey" FOREIGN KEY ("sede_id") REFERENCES "sedes"("id_sedes") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "equipos" ADD CONSTRAINT "equipos_tipo_id_fkey" FOREIGN KEY ("tipo_id") REFERENCES "tipos_de_equipos"("id_tipos_equipos") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "sedes" ADD CONSTRAINT "sedes_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresas"("id_empresa") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "almacenes" ADD CONSTRAINT "almacenes_sede_id_fkey" FOREIGN KEY ("sede_id") REFERENCES "sedes"("id_sedes") ON DELETE RESTRICT ON UPDATE NO ACTION;
