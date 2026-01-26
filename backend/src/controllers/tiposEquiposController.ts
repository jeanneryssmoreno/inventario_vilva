import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todos los tipos de equipos
export const getAllTiposEquipos = async (req: Request, res: Response) => {
    try {
        const tiposEquipos = await prisma.tipos_de_equipos.findMany({
            include: {
                equipos: true,
            },
        });
        res.json(tiposEquipos);
    } catch (error) {
        console.error('Error al obtener tipos de equipos:', error);
        res.status(500).json({ error: 'Error al obtener tipos de equipos' });
    }
};

// Obtener un tipo de equipo por ID
export const getTipoEquipoById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const tipoEquipoId = Array.isArray(id) ? id[0] : id;
        const tipoEquipo = await prisma.tipos_de_equipos.findUnique({
            where: { id_tipos_equipos: BigInt(tipoEquipoId) },
            include: {
                equipos: true,
            },
        });

        if (!tipoEquipo) {
            return res.status(404).json({ error: 'Tipo de equipo no encontrado' });
        }

        res.json(tipoEquipo);
    } catch (error) {
        console.error('Error al obtener el tipo de equipo:', error);
        res.status(500).json({ error: 'Error al obtener el tipo de equipo' });
    }
};

// Crear un nuevo tipo de equipo
export const createTipoEquipo = async (req: Request, res: Response) => {
    try {
        const tipoEquipo = await prisma.tipos_de_equipos.create({
            data: req.body,
        });
        res.status(201).json(tipoEquipo);
    } catch (error) {
        console.error('Error al crear tipo de equipo:', error);
        res.status(500).json({ error: 'Error al crear tipo de equipo' });
    }
};

// Actualizar un tipo de equipo
export const updateTipoEquipo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const tipoEquipoId = Array.isArray(id) ? id[0] : id;
        const tipoEquipo = await prisma.tipos_de_equipos.update({
            where: { id_tipos_equipos: BigInt(tipoEquipoId) },
            data: req.body,
        });
        res.json(tipoEquipo);
    } catch (error) {
        console.error('Error al actualizar tipo de equipo:', error);
        res.status(500).json({ error: 'Error al actualizar tipo de equipo' });
    }
};

// Eliminar un tipo de equipo
export const deleteTipoEquipo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const tipoEquipoId = Array.isArray(id) ? id[0] : id;
        await prisma.tipos_de_equipos.delete({
            where: { id_tipos_equipos: BigInt(tipoEquipoId) },
        });
        res.json({ message: 'Tipo de equipo eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar tipo de equipo:', error);
        res.status(500).json({ error: 'Error al eliminar tipo de equipo' });
    }
};
