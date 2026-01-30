import { apiClient } from './apiClient';

export interface EquipoRelacion {
    id?: number;
    nombre?: string | null;
}

export interface EquipoEmpleado {
    id?: number;
    nombre_completo: string;
}

export interface Equipo {
    id_equipos: string; // UUID
    hostname?: string | null;
    ip_address?: string | null;
    numero_activo?: string | null;
    modelo?: string | null;
    serial: string;
    estado?: string | null;
    usuario_pc?: string | null;
    procesador?: string | null;
    ram?: string | null;
    disco?: string | null;
    sistema_operativo?: string | null;
    observaciones?: string | null;
    almacen_id?: string | null; // BigInt serializado como string
    tipos_de_equipos?: EquipoRelacion | null;
    marcas?: EquipoRelacion | null;
    sedes?: {
        nombre: string;
        departamento?: string | null;
        empresas?: {
            codigo_empresa: string;
            nombre: string;
        } | null;
    } | null;
    empleados?: EquipoEmpleado | null;
}

export const getEquipos = async (filters?: { sede_id?: number; almacen_id?: number; marca_id?: number; tipo_id?: number; empleado_id?: number; page?: number; pageSize?: number; }): Promise<Equipo[]> => {
    const params = new URLSearchParams();
    if (filters?.sede_id != null) params.set('sede_id', String(filters.sede_id));
    if (filters?.almacen_id != null) params.set('almacen_id', String(filters.almacen_id));
    if (filters?.marca_id != null) params.set('marca_id', String(filters.marca_id));
    if (filters?.tipo_id != null) params.set('tipo_id', String(filters.tipo_id));
    if (filters?.empleado_id != null) params.set('empleado_id', String(filters.empleado_id));
    if (filters?.page != null) params.set('page', String(filters.page));
    if (filters?.pageSize != null) params.set('pageSize', String(filters.pageSize));

    const path = params.toString() ? `/equipos?${params.toString()}` : '/equipos';
    const { data } = await apiClient.get<Equipo[]>(path);
    return data;
};

export const getEquipo = async (id: string): Promise<Equipo> => {
    const { data } = await apiClient.get<Equipo>(`/equipos/${id}`);
    return data;
};

export interface CreateEquipoDto {
    hostname?: string;
    ip_address?: string;
    numero_activo?: string;
    modelo?: string;
    serial: string;
    tipo_id?: string | number;
    marca_id?: string | number;
    sede_id?: string | number;
    empleado_id?: string | number;
    almacen_id?: string | number;
    usuario_pc?: string;
    procesador?: string;
    ram?: string;
    disco?: string;
    sistema_operativo?: string;
    observaciones?: string;
}

export const createEquipo = async (data: CreateEquipoDto): Promise<Equipo> => {
    const response = await apiClient.post<Equipo>('/equipos', data);
    return response.data;
};

export const updateEquipo = async (
    id: string,
    data: Partial<CreateEquipoDto>,
): Promise<Equipo> => {
    const response = await apiClient.put<Equipo>(`/equipos/${id}`, data);
    return response.data;
};

export const deleteEquipo = async (id: string): Promise<void> => {
    await apiClient.delete(`/equipos/${id}`);
};
