import { Request, Response } from 'express';
import prisma from '../db.js';

// Obtener todos los equipos
export const getAllEquipos = async (req: Request, res: Response) => {
    try {
        const { sede_id, almacen_id, marca_id, tipo_id, empleado_id, page, pageSize, page_size, limit } = req.query as Record<string, string | undefined>;

        const where: any = {};
        try {
            if (sede_id) where.sede_id = BigInt(sede_id);
            if (almacen_id) where.almacen_id = BigInt(almacen_id);
            if (marca_id) where.marca_id = BigInt(marca_id);
            if (tipo_id) where.tipo_id = BigInt(tipo_id);
            if (empleado_id) where.empleado_id = BigInt(empleado_id);
        } catch (e) {
            return res.status(400).json({ error: 'Parámetros de filtro inválidos' });
        }

        let skip: number | undefined;
        let take: number | undefined;
        const p = page ? parseInt(page, 10) : 0;
        const psRaw = pageSize ?? page_size ?? limit;
        const ps = psRaw ? parseInt(psRaw, 10) : 0;
        if (p > 0 && ps > 0) {
            skip = (p - 1) * ps;
            take = ps;
        }

        const equipos = await prisma.equipos.findMany({
            where,
            include: {
                tipos_de_equipos: true,
                marcas: true,
                sedes: {
                    include: {
                        empresas: true
                    }
                },
                empleados: true,
            },
            orderBy: { fecha_registro: 'desc' },
            skip,
            take,
        });
        res.json(equipos);
    } catch (error) {
        console.error('Error al obtener equipos:', error);
        res.status(500).json({ error: 'Error al obtener equipos', details: error });
    }
};

// Obtener un equipo por ID
export const getEquipoById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const equipoId = Array.isArray(id) ? id[0] : id;
        const equipo = await prisma.equipos.findUnique({
            where: { id_equipos: equipoId },
            include: {
                tipos_de_equipos: true,
                marcas: true,
                sedes: {
                    include: {
                        empresas: true
                    }
                },
                empleados: true,
            },
        });

        if (!equipo) {
            return res.status(404).json({ error: 'Equipo no encontrado' });
        }

        res.json(equipo);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el equipo' });
    }
};

// Crear un nuevo equipo
export const createEquipo = async (req: Request, res: Response) => {
    try {
        const {
            tipo_id, marca_id, sede_id, empleado_id, almacen_id,
            modelo, serial, numero_activo, hostname, ip_address,
            tipo_ip, estado, usuario_pc, procesador, ram, disco,
            sistema_operativo, observaciones, fecha_compra
        } = req.body;

        const data: any = {
            serial,
            modelo,
            numero_activo,
            hostname,
            ip_address,
            tipo_ip,
            estado,
            usuario_pc,
            procesador,
            ram,
            disco,
            sistema_operativo,
            observaciones,
            fecha_compra: fecha_compra ? new Date(fecha_compra) : undefined,
        };

        // Asignar BigInt IDs solo si están presentes y no son nulos/vacíos
        if (sede_id != null && sede_id !== '') data.sede_id = BigInt(sede_id);
        if (almacen_id != null && almacen_id !== '') data.almacen_id = BigInt(almacen_id);
        if (marca_id != null && marca_id !== '') data.marca_id = BigInt(marca_id);
        if (tipo_id != null && tipo_id !== '') data.tipo_id = BigInt(tipo_id);
        if (empleado_id != null && empleado_id !== '') data.empleado_id = BigInt(empleado_id);

        const equipo = await prisma.equipos.create({
            data,
        });
        res.status(201).json(equipo);
    } catch (error) {
        console.error('Error al crear equipo:', error);
        res.status(500).json({ error: 'Error al crear equipo', details: error });
    }
};

// Actualizar un equipo
export const updateEquipo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const equipoId = Array.isArray(id) ? id[0] : id;
        
        const {
            tipo_id, marca_id, sede_id, empleado_id, almacen_id,
            modelo, serial, numero_activo, hostname, ip_address,
            tipo_ip, estado, usuario_pc, procesador, ram, disco,
            sistema_operativo, observaciones, fecha_compra
        } = req.body;

        const data: any = {};
        if (serial !== undefined) data.serial = serial;
        if (modelo !== undefined) data.modelo = modelo;
        if (numero_activo !== undefined) data.numero_activo = numero_activo;
        if (hostname !== undefined) data.hostname = hostname;
        if (ip_address !== undefined) data.ip_address = ip_address;
        if (tipo_ip !== undefined) data.tipo_ip = tipo_ip;
        if (estado !== undefined) data.estado = estado;
        if (usuario_pc !== undefined) data.usuario_pc = usuario_pc;
        if (procesador !== undefined) data.procesador = procesador;
        if (ram !== undefined) data.ram = ram;
        if (disco !== undefined) data.disco = disco;
        if (sistema_operativo !== undefined) data.sistema_operativo = sistema_operativo;
        if (observaciones !== undefined) data.observaciones = observaciones;
        if (fecha_compra !== undefined) data.fecha_compra = fecha_compra ? new Date(fecha_compra) : null;

        if (sede_id != null && sede_id !== '') data.sede_id = BigInt(sede_id);
        if (almacen_id != null && almacen_id !== '') data.almacen_id = BigInt(almacen_id);
        if (marca_id != null && marca_id !== '') data.marca_id = BigInt(marca_id);
        if (tipo_id != null && tipo_id !== '') data.tipo_id = BigInt(tipo_id);
        if (empleado_id != null && empleado_id !== '') data.empleado_id = BigInt(empleado_id);

        const equipo = await prisma.equipos.update({
            where: { id_equipos: equipoId },
            data,
        });
        res.json(equipo);
    } catch (error) {
        console.error('Error al actualizar equipo:', error);
        res.status(500).json({ error: 'Error al actualizar equipo', details: error });
    }
};

// Eliminar un equipo
export const deleteEquipo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const equipoId = Array.isArray(id) ? id[0] : id;
        await prisma.equipos.delete({
            where: { id_equipos: equipoId },
        });
        res.json({ message: 'Equipo eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar equipo' });
    }
};