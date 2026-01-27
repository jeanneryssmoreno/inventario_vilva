import { apiClient } from './apiClient';

export interface Empresa {
    id: string; // BigInt serializado como string
    nombre: string;
    identificador?: string | null; // mapea a codigo_empresa
    nit?: string | null;
    razon_social?: string | null;
    telefono?: string | null;
    email?: string | null;
    direccion?: string | null;
    activo?: boolean;
}

type BackendEmpresa = {
    id_empresa: string;
    nombre: string;
    codigo_empresa?: string | null;
    nit?: string | null;
    razon_social?: string | null;
    telefono?: string | null;
    email?: string | null;
    direccion?: string | null;
    activo?: boolean;
};

export const getEmpresas = async (): Promise<Empresa[]> => {
    const { data } = await apiClient.get<BackendEmpresa[]>('/empresas');
    return data.map((e) => ({
        id: String(e.id_empresa),
        nombre: e.nombre,
        identificador: e.codigo_empresa ?? null,
        nit: e.nit ?? null,
        razon_social: e.razon_social ?? null,
        telefono: e.telefono ?? null,
        email: e.email ?? null,
        direccion: e.direccion ?? null,
        activo: e.activo ?? true,
    }));
};

export const getEmpresaById = async (id: string): Promise<Empresa> => {
    const { data } = await apiClient.get<BackendEmpresa>(`/empresas/${id}`);
    return {
        id: String(data.id_empresa),
        nombre: data.nombre,
        identificador: data.codigo_empresa ?? null,
        nit: data.nit ?? null,
        razon_social: data.razon_social ?? null,
        telefono: data.telefono ?? null,
        email: data.email ?? null,
        direccion: data.direccion ?? null,
        activo: data.activo ?? true,
    };
};

export const createEmpresa = async (empresaData: {
    nombre: string;
    codigo_empresa?: string;
    nit?: string;
    razon_social?: string;
    telefono?: string;
    email?: string;
    direccion?: string;
}): Promise<Empresa> => {
    const { data } = await apiClient.post<BackendEmpresa>('/empresas', empresaData);
    return {
        id: String(data.id_empresa),
        nombre: data.nombre,
        identificador: data.codigo_empresa ?? null,
        nit: data.nit ?? null,
        razon_social: data.razon_social ?? null,
        telefono: data.telefono ?? null,
        email: data.email ?? null,
        direccion: data.direccion ?? null,
        activo: data.activo ?? true,
    };
};

export const updateEmpresa = async (id: string, empresaData: Partial<{
    nombre: string;
    codigo_empresa?: string;
    nit?: string;
    razon_social?: string;
    telefono?: string;
    email?: string;
    direccion?: string;
}>): Promise<Empresa> => {
    const { data } = await apiClient.put<BackendEmpresa>(`/empresas/${id}`, empresaData);
    return {
        id: String(data.id_empresa),
        nombre: data.nombre,
        identificador: data.codigo_empresa ?? null,
        nit: data.nit ?? null,
        razon_social: data.razon_social ?? null,
        telefono: data.telefono ?? null,
        email: data.email ?? null,
        direccion: data.direccion ?? null,
        activo: data.activo ?? true,
    };
};

export const toggleEmpresaActivo = async (id: string): Promise<Empresa> => {
    const { data } = await apiClient.patch<BackendEmpresa>(`/empresas/${id}/toggle-activo`);
    return {
        id: String(data.id_empresa),
        nombre: data.nombre,
        identificador: data.codigo_empresa ?? null,
        nit: data.nit ?? null,
        razon_social: data.razon_social ?? null,
        telefono: data.telefono ?? null,
        email: data.email ?? null,
        direccion: data.direccion ?? null,
        activo: data.activo ?? true,
    };
};

export const deleteEmpresa = async (id: string): Promise<void> => {
    await apiClient.delete(`/empresas/${id}`);
};
