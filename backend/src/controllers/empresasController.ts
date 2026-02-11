import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todas las empresas
export const getAllEmpresas = async (req: Request, res: Response) => {
    try {
        const empresas = await prisma.empresas.findMany({
            include: {
                sedes: {
                    include: {
                        almacenes: true,
                    },
                },
            },
        });
        res.json(empresas);
    } catch (error) {
        console.error('Error al obtener empresas:', error);
        res.status(500).json({ error: 'Error al obtener empresas' });
    }
};

// Obtener una empresa por ID
export const getEmpresaById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empresaId = Array.isArray(id) ? id[0] : id;
        const empresa = await prisma.empresas.findUnique({
            where: { id_empresa: BigInt(empresaId) },
            include: {
                sedes: {
                    include: {
                        almacenes: true,
                        equipos: true,
                    },
                },
            },
        });

        if (!empresa) {
            return res.status(404).json({ error: 'Empresa no encontrada' });
        }

        res.json(empresa);
    } catch (error) {
        console.error('Error al obtener la empresa:', error);
        res.status(500).json({ error: 'Error al obtener la empresa' });
    }
};

// Crear una nueva empresa
export const createEmpresa = async (req: Request, res: Response) => {
    try {
        const { codigo_empresa } = req.body;
        
        if (codigo_empresa) {
            const existingEmpresa = await prisma.empresas.findFirst({
                where: { codigo_empresa },
            });

            if (existingEmpresa) {
                return res.status(400).json({ error: 'El código de empresa ya existe' });
            }
        }

        const empresa = await prisma.empresas.create({
            data: req.body,
        });
        res.status(201).json(empresa);
    } catch (error) {
        console.error('Error al crear empresa:', error);
        res.status(500).json({ error: 'Error al crear empresa' });
    }
};

// Actualizar una empresa
export const updateEmpresa = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empresaId = Array.isArray(id) ? id[0] : id;
        const { codigo_empresa } = req.body;

        if (codigo_empresa) {
             const existingEmpresa = await prisma.empresas.findFirst({
                where: { 
                    codigo_empresa,
                    id_empresa: { not: BigInt(empresaId) }
                },
            });

            if (existingEmpresa) {
                return res.status(400).json({ error: 'El código de empresa ya existe' });
            }
        }

        const empresa = await prisma.empresas.update({
            where: { id_empresa: BigInt(empresaId) },
            data: req.body,
        });
        res.json(empresa);
    } catch (error) {
        console.error('Error al actualizar empresa:', error);
        res.status(500).json({ error: 'Error al actualizar empresa' });
    }
};

// Eliminar una empresa
export const deleteEmpresa = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empresaId = Array.isArray(id) ? id[0] : id;
        
        // Verificar si la empresa existe
        const empresaExistente = await prisma.empresas.findUnique({
            where: { id_empresa: BigInt(empresaId) },
        });

        if (!empresaExistente) {
            return res.status(404).json({ error: 'Empresa no encontrada' });
        }

        await prisma.empresas.delete({
            where: { id_empresa: BigInt(empresaId) },
        });
        res.json({ message: 'Empresa eliminada correctamente' });
    } catch (error: any) {
        console.error('Error al eliminar empresa:', error);
        // Manejar errores específicos de Prisma
        if (error.code === 'P2003') {
            return res.status(400).json({ 
                error: 'No se puede eliminar la empresa porque tiene sedes asociadas' 
            });
        }
        res.status(500).json({ 
            error: 'Error al eliminar la empresa',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};
