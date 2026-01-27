import { apiClient } from './apiClient';

export interface Almacen {
    id_almacen: string; // BigInt serializado a string
    sede_id: string; // Relación con sede - REQUERIDO
    departamento?: string | null; // Heredado de la sede
    nombre?: string | null;
    codigo?: string | null; // mapea a codigo_almacen
    descripcion?: string | null;
    responsable?: string | null;
    activo?: boolean;
    // Información heredada de la sede
    sede?: {
        nombre: string;
        departamento: string;
    } | null;
}

type BackendAlmacen = {
    id_almacen: string;
    sede_id: string;
    departamento?: string | null;
    nombre?: string | null;
    codigo_almacen?: string | null;
    descripcion?: string | null;
    responsable?: string | null;
    activo?: boolean;
    // Relación con sede (si el backend la incluye con include)
    sedes?: {
        nombre: string;
        departamento?: string | null;
        localidad?: string | null; // Mantener por compatibilidad
    } | null;
};

export const getAlmacenes = async (): Promise<Almacen[]> => {
    const { data } = await apiClient.get<BackendAlmacen[]>('/almacenes');
    return data.map((a) => mapBackendAlmacenToFrontend(a));
};

/**
 * Obtiene los almacenes de una sede específica
 * El departamento se hereda automáticamente de la sede
 */
export const getAlmacenesBySede = async (sedeId: string): Promise<Almacen[]> => {
    const { data } = await apiClient.get<BackendAlmacen[]>(`/almacenes?sede_id=${sedeId}`);
    return data.map((a) => mapBackendAlmacenToFrontend(a));
};

/**
 * Obtiene un almacén por su ID
 */
export const getAlmacen = async (id: string): Promise<Almacen> => {
    const { data } = await apiClient.get<BackendAlmacen>(`/almacenes/${id}`);
    return mapBackendAlmacenToFrontend(data);
};

/**
 * Crea un nuevo almacén asociado a una sede
 * El sede_id se pasa automáticamente desde el contexto de navegación
 */
export const createAlmacen = async (almacenData: {
    sede_id: string;
    nombre: string;
    codigo_almacen?: string;
    descripcion?: string;
    responsable?: string;
}): Promise<Almacen> => {
    const { data } = await apiClient.post<BackendAlmacen>('/almacenes', almacenData);
    return mapBackendAlmacenToFrontend(data);
};

export const updateAlmacen = async (id: string, almacenData: Partial<{
    sede_id: string;
    nombre: string;
    codigo_almacen?: string;
    descripcion?: string;
    responsable?: string;
}>): Promise<Almacen> => {
    const { data } = await apiClient.put<BackendAlmacen>(`/almacenes/${id}`, almacenData);
    return mapBackendAlmacenToFrontend(data);
};

export const deleteAlmacen = async (id: string): Promise<void> => {
    await apiClient.delete(`/almacenes/${id}`);
};

const mapBackendAlmacenToFrontend = (a: BackendAlmacen): Almacen => ({
    id_almacen: String(a.id_almacen),
    sede_id: String(a.sede_id),
    departamento: a.departamento ?? null,
    nombre: a.nombre ?? null,
    codigo: a.codigo_almacen ?? null,
    descripcion: a.descripcion ?? null,
    responsable: a.responsable ?? null,
    activo: a.activo ?? true,
    sede: a.sedes ? {
        nombre: a.sedes.nombre,
        departamento: a.sedes.departamento ?? a.sedes.localidad ?? 'N/A',
    } : null,
});
