import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todas las marcas
export const getAllMarcas = async (req: Request, res: Response) => {
    try {
        const marcas = await prisma.marcas.findMany({
            include: {
                equipos: true,
            },
        });
        res.json(marcas);
    } catch (error) {
        console.error('Error al obtener marcas:', error);
        res.status(500).json({ error: 'Error al obtener marcas' });
    }
};

// Obtener una marca por ID
export const getMarcaById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const marcaId = Array.isArray(id) ? id[0] : id;
        const marca = await prisma.marcas.findUnique({
            where: { id_marca: BigInt(marcaId) },
            include: {
                equipos: true,
            },
        });

        if (!marca) {
            return res.status(404).json({ error: 'Marca no encontrada' });
        }

        res.json(marca);
    } catch (error) {
        console.error('Error al obtener la marca:', error);
        res.status(500).json({ error: 'Error al obtener la marca' });
    }
};

// Crear una nueva marca
export const createMarca = async (req: Request, res: Response) => {
    try {
        const marca = await prisma.marcas.create({
            data: req.body,
        });
        res.status(201).json(marca);
    } catch (error) {
        console.error('Error al crear marca:', error);
        res.status(500).json({ error: 'Error al crear marca' });
    }
};

// Actualizar una marca
export const updateMarca = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const marcaId = Array.isArray(id) ? id[0] : id;
        const marca = await prisma.marcas.update({
            where: { id_marca: BigInt(marcaId) },
            data: req.body,
        });
        res.json(marca);
    } catch (error) {
        console.error('Error al actualizar marca:', error);
        res.status(500).json({ error: 'Error al actualizar marca' });
    }
};

// Eliminar una marca
export const deleteMarca = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const marcaId = Array.isArray(id) ? id[0] : id;
        await prisma.marcas.delete({
            where: { id_marca: BigInt(marcaId) },
        });
        res.json({ message: 'Marca eliminada correctamente' });
    } catch (error) {
        console.error('Error al eliminar marca:', error);
        res.status(500).json({ error: 'Error al eliminar marca' });
    }
};
