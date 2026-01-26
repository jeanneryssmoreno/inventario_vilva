import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todos los empleados
export const getAllEmpleados = async (req: Request, res: Response) => {
    try {
        const empleados = await prisma.empleados.findMany({
            include: {
                equipos: true,
            },
        });
        res.json(empleados);
    } catch (error) {
        console.error('Error al obtener empleados:', error);
        res.status(500).json({ error: 'Error al obtener empleados' });
    }
};

// Obtener un empleado por ID
export const getEmpleadoById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empleadoId = Array.isArray(id) ? id[0] : id;
        const empleado = await prisma.empleados.findUnique({
            where: { id_empleados: BigInt(empleadoId) },
            include: {
                equipos: true,
            },
        });

        if (!empleado) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }

        res.json(empleado);
    } catch (error) {
        console.error('Error al obtener el empleado:', error);
        res.status(500).json({ error: 'Error al obtener el empleado' });
    }
};

// Crear un nuevo empleado
export const createEmpleado = async (req: Request, res: Response) => {
    try {
        const empleado = await prisma.empleados.create({
            data: req.body,
        });
        res.status(201).json(empleado);
    } catch (error) {
        console.error('Error al crear empleado:', error);
        res.status(500).json({ error: 'Error al crear empleado' });
    }
};

// Actualizar un empleado
export const updateEmpleado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empleadoId = Array.isArray(id) ? id[0] : id;
        const empleado = await prisma.empleados.update({
            where: { id_empleados: BigInt(empleadoId) },
            data: req.body,
        });
        res.json(empleado);
    } catch (error) {
        console.error('Error al actualizar empleado:', error);
        res.status(500).json({ error: 'Error al actualizar empleado' });
    }
};

// Eliminar un empleado
export const deleteEmpleado = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const empleadoId = Array.isArray(id) ? id[0] : id;
        await prisma.empleados.delete({
            where: { id_empleados: BigInt(empleadoId) },
        });
        res.json({ message: 'Empleado eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar empleado:', error);
        res.status(500).json({ error: 'Error al eliminar empleado' });
    }
};
