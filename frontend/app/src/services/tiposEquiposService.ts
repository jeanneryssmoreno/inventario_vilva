import { apiClient } from './apiClient';

export interface TipoEquipo {
    id_tipos_equipos: string;
    nombre: string;
}

type BackendTipoEquipo = {
    id_tipos_equipos: string;
    nombre: string;
};

export const getTiposEquipos = async (): Promise<TipoEquipo[]> => {
    const { data } = await apiClient.get<BackendTipoEquipo[]>('/tipos-equipos'); // Ajusta URL según backend
    return data.map((t) => ({
        id_tipos_equipos: String(t.id_tipos_equipos),
        nombre: t.nombre,
    }));
};
