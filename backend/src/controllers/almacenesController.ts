import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todos los almacenes
export const getAllAlmacenes = async (req: Request, res: Response) => {
    try {
        const { sede_id } = req.query;

        const whereClause = sede_id ? { sede_id: BigInt(sede_id as string) } : {};

        const almacenes = await prisma.almacenes.findMany({
            where: whereClause,
            include: {
                sedes: true,
                equipos: true,
            },
        });
        res.json(almacenes);
    } catch (error) {
        console.error('Error al obtener almacenes:', error);
        res.status(500).json({ error: 'Error al obtener almacenes' });
    }
};

// Obtener un almacén por ID
export const getAlmacenById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const almacenId = Array.isArray(id) ? id[0] : id;
        const almacen = await prisma.almacenes.findUnique({
            where: { id_almacen: BigInt(almacenId) },
            include: {
                sedes: true,
                equipos: true,
            },
        });

        if (!almacen) {
            return res.status(404).json({ error: 'Almacén no encontrado' });
        }

        res.json(almacen);
    } catch (error) {
        console.error('Error al obtener el almacén:', error);
        res.status(500).json({ error: 'Error al obtener el almacén' });
    }
};

// Crear un nuevo almacén
export const createAlmacen = async (req: Request, res: Response) => {
    try {
        const { sede_id, ...rest } = req.body;
        
        // Obtener la sede para heredar el departamento
        const sede = await prisma.sedes.findUnique({
            where: { id_sedes: BigInt(sede_id) }
        });

        if (!sede) {
            return res.status(404).json({ error: 'Sede no encontrada' });
        }

        if (rest.codigo_almacen) {
            const existingAlmacen = await prisma.almacenes.findFirst({
                where: { codigo_almacen: rest.codigo_almacen },
            });

            if (existingAlmacen) {
                return res.status(400).json({ error: 'El código de almacén ya existe' });
            }
        }

        // Crear almacén con departamento heredado
        const almacen = await prisma.almacenes.create({
            data: {
                ...rest,
                sede_id: BigInt(sede_id),
                departamento: sede.departamento, // Heredar departamento de la sede
            },
        });
        res.status(201).json(almacen);
    } catch (error) {
        console.error('Error al crear almacén:', error);
        res.status(500).json({ error: 'Error al crear almacén' });
    }
};

// Actualizar un almacén
export const updateAlmacen = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const almacenId = Array.isArray(id) ? id[0] : id;
        const { sede_id, ...rest } = req.body;

        let updateData: any = { ...rest };

        // Si se cambia la sede, heredar el nuevo departamento
        if (sede_id !== undefined) {
            const sede = await prisma.sedes.findUnique({
                where: { id_sedes: BigInt(sede_id) }
            });

            if (!sede) {
                return res.status(404).json({ error: 'Sede no encontrada' });
            }

            updateData.sede_id = BigInt(sede_id);
            updateData.departamento = sede.departamento; // Heredar departamento de la nueva sede
        }

        if (rest.codigo_almacen) {
            const existingAlmacen = await prisma.almacenes.findFirst({
                where: { 
                    codigo_almacen: rest.codigo_almacen,
                    id_almacen: { not: BigInt(almacenId) }
                },
            });

            if (existingAlmacen) {
                return res.status(400).json({ error: 'El código de almacén ya existe' });
            }
        }

        const almacen = await prisma.almacenes.update({
            where: { id_almacen: BigInt(almacenId) },
            data: updateData,
        });
        res.json(almacen);
    } catch (error) {
        console.error('Error al actualizar almacén:', error);
        res.status(500).json({ error: 'Error al actualizar almacén' });
    }
};

// Eliminar un almacén
export const deleteAlmacen = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const almacenId = Array.isArray(id) ? id[0] : id;
        
        // Verificar si el almacén existe
        const almacenExistente = await prisma.almacenes.findUnique({
            where: { id_almacen: BigInt(almacenId) },
        });

        if (!almacenExistente) {
            return res.status(404).json({ error: 'Almacén no encontrado' });
        }

        await prisma.almacenes.delete({
            where: { id_almacen: BigInt(almacenId) },
        });
        res.json({ message: 'Almacén eliminado correctamente' });
    } catch (error: any) {
        console.error('Error al eliminar almacén:', error);
        // Manejar errores específicos de Prisma
        if (error.code === 'P2003') {
            return res.status(400).json({ 
                error: 'No se puede eliminar el almacén porque tiene equipos asociados' 
            });
        }
        res.status(500).json({ 
            error: 'Error al eliminar el almacén',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};
