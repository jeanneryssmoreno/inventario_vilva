import { apiClient } from './apiClient';

export interface Sede {
  id_sedes: string; // BigInt serializado a string
  nombre?: string | null;
  direccion?: string | null;
  departamento?: string | null; // Departamento de la sede
  codigo_sede?: string | null;
  empresa_id?: string | null;
  codigo_empresa?: string | null; // Heredado de empresa
  activo?: boolean;
}

type BackendSede = {
  id_sedes: string;
  nombre?: string | null;
  direccion?: string | null;
  departamento?: string | null;
  localidad?: string | null; // Mantener por compatibilidad
  codigo_sede?: string | null;
  empresa_id?: string | null;
  activo?: boolean;
  empresas?: {
    codigo_empresa: string;
  } | null;
};

export const getSedes = async (): Promise<Sede[]> => {
  const { data } = await apiClient.get<BackendSede[]>('/sedes');
  return data.map((s) => ({
    id_sedes: String(s.id_sedes),
    nombre: s.nombre ?? null,
    direccion: s.direccion ?? null,
    departamento: s.departamento ?? s.localidad ?? null,
    codigo_sede: s.codigo_sede ?? null,
    empresa_id: s.empresa_id ? String(s.empresa_id) : null,
    codigo_empresa: s.empresas?.codigo_empresa ?? null,
    activo: s.activo ?? true,
  }));
};

/**
 * Obtiene las sedes de una empresa específica
 */
export const getSedesByEmpresa = async (empresaId: string): Promise<Sede[]> => {
  const { data } = await apiClient.get<BackendSede[]>(`/sedes?empresa_id=${empresaId}`);
  return data.map((s) => ({
    id_sedes: String(s.id_sedes),
    nombre: s.nombre ?? null,
    direccion: s.direccion ?? null,
    departamento: s.departamento ?? s.localidad ?? null,
    codigo_sede: s.codigo_sede ?? null,
    empresa_id: s.empresa_id ? String(s.empresa_id) : null,
    codigo_empresa: s.empresas?.codigo_empresa ?? null,
    activo: s.activo ?? true,
  }));
};

/**
 * Obtiene una sede por su ID
 */
export const getSede = async (sedeId: string): Promise<Sede> => {
  const { data } = await apiClient.get<BackendSede>(`/sedes/${sedeId}`);
  return {
    id_sedes: String(data.id_sedes),
    nombre: data.nombre ?? null,
    direccion: data.direccion ?? null,
    departamento: data.departamento ?? data.localidad ?? null,
    codigo_sede: data.codigo_sede ?? null,
    empresa_id: data.empresa_id ? String(data.empresa_id) : null,
    codigo_empresa: data.empresas?.codigo_empresa ?? null,
    activo: data.activo ?? true,
  };
};

export const createSede = async (sedeData: {
  nombre: string;
  departamento: string;
  codigo_sede?: string;
  direccion?: string;
  empresa_id?: string;
}): Promise<Sede> => {
  const { data } = await apiClient.post<BackendSede>('/sedes', sedeData);
  return {
    id_sedes: String(data.id_sedes),
    nombre: data.nombre ?? null,
    direccion: data.direccion ?? null,
    departamento: data.departamento ?? data.localidad ?? null,
    codigo_sede: data.codigo_sede ?? null,
    empresa_id: data.empresa_id ? String(data.empresa_id) : null,
    codigo_empresa: data.empresas?.codigo_empresa ?? null,
    activo: data.activo ?? true,
  };
};

export const updateSede = async (id: string, sedeData: Partial<{
  nombre: string;
  departamento: string;
  codigo_sede?: string;
  direccion?: string;
  empresa_id?: string;
}>): Promise<Sede> => {
  const { data } = await apiClient.put<BackendSede>(`/sedes/${id}`, sedeData);
  return {
    id_sedes: String(data.id_sedes),
    nombre: data.nombre ?? null,
    direccion: data.direccion ?? null,
    departamento: data.departamento ?? data.localidad ?? null,
    codigo_sede: data.codigo_sede ?? null,
    empresa_id: data.empresa_id ? String(data.empresa_id) : null,
    codigo_empresa: data.empresas?.codigo_empresa ?? null,
    activo: data.activo ?? true,
  };
};

export const deleteSede = async (id: string): Promise<void> => {
  await apiClient.delete(`/sedes/${id}`);
};

export const getSedeById = getSede;
