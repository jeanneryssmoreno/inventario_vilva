import { PrismaClient } from '../generated/prisma/index.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    // Crear/Actualizar empresa de ejemplo (idempotente)
    const empresa = await prisma.empresas.upsert({
        where: { codigo_empresa: 'VILVA001' },
        update: {
            nombre: 'Vilva Corporation',
            razon_social: 'Vilva Corp S.A.S.',
            nit: 'J-12345678-0',
            telefono: '+58 212 1234567',
            email: 'info@vilva.com',
            direccion: 'Calle Principal 123',
            activo: true,
        },
        create: {
            codigo_empresa: 'VILVA001',
            nombre: 'Vilva Corporation',
            razon_social: 'Vilva Corp S.A.S.',
            nit: 'J-12345678-0',
            telefono: '+58 212 1234567',
            email: 'info@vilva.com',
            direccion: 'Calle Principal 123',
            activo: true,
        },
    });

    console.log('✅ Empresa creada:', empresa.nombre);

    // Vincular sedes existentes a la empresa
    let sedes = await prisma.sedes.findMany();

    // Si no hay sedes, crear un par por defecto y vincular a la empresa
    if (sedes.length === 0) {
        const sede1 = await prisma.sedes.create({
            data: {
                nombre: 'Sede Principal',
                departamento: 'Cundinamarca',
                localidad: 'Bogotá',
                activo: true,
                empresa_id: empresa.id_empresa,
            },
        });
        const sede2 = await prisma.sedes.create({
            data: {
                nombre: 'Sede Secundaria',
                departamento: 'Antioquia',
                localidad: 'Medellín',
                activo: true,
                empresa_id: empresa.id_empresa,
            },
        });
        sedes = [sede1, sede2];
        console.log('✅ Sedes creadas y vinculadas a la empresa');
    } else {
        for (const sede of sedes) {
            await prisma.sedes.update({
                where: { id_sedes: sede.id_sedes },
                data: { empresa_id: empresa.id_empresa },
            });
        }
        console.log(`✅ ${sedes.length} sedes vinculadas a la empresa`);
    }

    // Crear almacenes de ejemplo
    if (sedes.length > 0) {
        const existingAlm1 = await prisma.almacenes.findFirst({
            where: { codigo_almacen: 'ALM-001', sede_id: sedes[0].id_sedes },
        });
        const almacen1 = existingAlm1
            ? existingAlm1
            : await prisma.almacenes.create({
                data: {
                    sede_id: sedes[0].id_sedes,
                    codigo_almacen: 'ALM-001',
                    nombre: 'Almacén Principal',
                    descripcion: 'Almacén principal de equipos de cómputo',
                    capacidad: 100,
                    unidad_medida: 'm²',
                    responsable: 'Juan Pérez',
                    activo: true,
                    departamento: 'Sistemas',
                },
            });

        console.log('✅ Almacén creado:', almacen1.nombre);

        if (sedes.length > 1) {
            const existingAlm2 = await prisma.almacenes.findFirst({
                where: { codigo_almacen: 'ALM-002', sede_id: sedes[1].id_sedes },
            });
            const almacen2 = existingAlm2
                ? existingAlm2
                : await prisma.almacenes.create({
                    data: {
                        sede_id: sedes[1].id_sedes,
                        codigo_almacen: 'ALM-002',
                        nombre: 'Almacén Secundario',
                        descripcion: 'Almacén de equipos auxiliares',
                        capacidad: 50,
                        unidad_medida: 'm²',
                        responsable: 'María García',
                        activo: true,
                        departamento: 'Logística',
                    },
                });

            console.log('✅ Almacén creado:', almacen2.nombre);
        }
    }

    // Seed Tipos de Equipos
    const tipos = [
        'CPU', 'Monitor', 'Teclado', 'Mouse', 
        'UPS', 'Regulador', 'Impresora', 
        'Router', 'Antena'
    ];

    for (const nombre of tipos) {
        await prisma.tipos_de_equipos.upsert({
            where: { nombre },
            update: {},
            create: { nombre }
        });
    }
    console.log(`✅ ${tipos.length} Tipos de equipos verificados/creados`);

    console.log('🎉 Seed completado exitosamente!');
}

main()
    .catch((e) => {
        console.error('❌ Error en seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
        await pool.end();
    });
