import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todas las sedes
export const getAllSedes = async (req: Request, res: Response) => {
    try {
        const { empresa_id } = req.query;
        
        const whereClause = empresa_id ? { empresa_id: BigInt(empresa_id as string) } : {};

        const sedes = await prisma.sedes.findMany({
            where: whereClause,
            include: {
                equipos: true,
                empresas: true, // Incluir empresa para heredar codigo_empresa
            },
        });
        res.json(sedes);
    } catch (error) {
        console.error('Error al obtener sedes:', error);
        res.status(500).json({ error: 'Error al obtener sedes' });
    }
};

// Obtener una sede por ID
export const getSedeById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const sedeId = Array.isArray(id) ? id[0] : id;
        const sede = await prisma.sedes.findUnique({
            where: { id_sedes: BigInt(sedeId) },
            include: {
                equipos: true,
                empresas: true, // Incluir empresa para heredar codigo_empresa
            },
        });

        if (!sede) {
            return res.status(404).json({ error: 'Sede no encontrada' });
        }

        res.json(sede);
    } catch (error) {
        console.error('Error al obtener la sede:', error);
        res.status(500).json({ error: 'Error al obtener la sede' });
    }
};

// Crear una nueva sede
export const createSede = async (req: Request, res: Response) => {
    try {
        const { codigo_sede } = req.body;
        
        if (codigo_sede) {
            const existingSede = await prisma.sedes.findFirst({
                where: { codigo_sede },
            });

            if (existingSede) {
                return res.status(400).json({ error: 'El código de sede ya existe' });
            }
        }

        const sede = await prisma.sedes.create({
            data: req.body,
        });
        res.status(201).json(sede);
    } catch (error) {
        console.error('Error al crear sede:', error);
        res.status(500).json({ error: 'Error al crear sede' });
    }
};

// Actualizar una sede
export const updateSede = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const sedeId = Array.isArray(id) ? id[0] : id;
        const { codigo_sede } = req.body;

        if (codigo_sede) {
            const existingSede = await prisma.sedes.findFirst({
                where: { 
                    codigo_sede,
                    id_sedes: { not: BigInt(sedeId) }
                },
            });

            if (existingSede) {
                return res.status(400).json({ error: 'El código de sede ya existe' });
            }
        }

        const sede = await prisma.sedes.update({
            where: { id_sedes: BigInt(sedeId) },
            data: req.body,
        });
        res.json(sede);
    } catch (error) {
        console.error('Error al actualizar sede:', error);
        res.status(500).json({ error: 'Error al actualizar sede' });
    }
};

// Eliminar una sede
export const deleteSede = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const sedeId = Array.isArray(id) ? id[0] : id;
        
        // Verificar si la sede existe
        const sedeExistente = await prisma.sedes.findUnique({
            where: { id_sedes: BigInt(sedeId) },
        });

        if (!sedeExistente) {
            return res.status(404).json({ error: 'Sede no encontrada' });
        }

        await prisma.sedes.delete({
            where: { id_sedes: BigInt(sedeId) },
        });
        res.json({ message: 'Sede eliminada correctamente' });
    } catch (error: any) {
        console.error('Error al eliminar sede:', error);
        // Manejar errores específicos de Prisma
        if (error.code === 'P2003') {
            return res.status(400).json({ 
                error: 'No se puede eliminar la sede porque tiene almacenes o equipos asociados' 
            });
        }
        res.status(500).json({ 
            error: 'Error al eliminar la sede',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};
