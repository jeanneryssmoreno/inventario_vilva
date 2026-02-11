import { useCallback, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import CircularProgress from '@mui/material/CircularProgress';
import EquipoForm, { type EquipoFormValues } from '../components/EquipoForm';
import { createEquipo, updateEquipo, getEquipo, type CreateEquipoDto } from '../../../services/equiposService';
import { getSede } from '../../../services/sedesService';
import { getAlmacenesBySede, type Almacen } from '../../../services/almacenesService';

const EquipoFormPage = () => {
    const { empresaId, sedeId, almacenId, equipoId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [departamento, setDepartamento] = useState<string>('');
    const [codigoEmpresa, setCodigoEmpresa] = useState<string>('');
    const [loadingSede, setLoadingSede] = useState(true);
    const [almacenes, setAlmacenes] = useState<Almacen[]>([]);

    const isEditing = !!equipoId;

    // Fetch Sede & Almacenes Info
    useEffect(() => {
        const fetchSedeData = async () => {
            if (!sedeId) {
                setLoadingSede(false);
                return;
            }
            try {
                // Paralelizar carga de sede y almacenes
                const [sedeData, almacenesData] = await Promise.all([
                    getSede(sedeId),
                    getAlmacenesBySede(sedeId)
                ]);
                
                setDepartamento(sedeData.departamento ?? 'N/A');
                setCodigoEmpresa(sedeData.codigo_empresa ?? 'N/A');
                setAlmacenes(almacenesData);
            } catch (err) {
                console.error('Error al obtener datos de la sede/almacenes:', err);
                setError('Error al cargar información contextual');
            } finally {
                setLoadingSede(false);
            }
        };
        fetchSedeData();
    }, [sedeId]);

    // Fetch Equipo Info if Editing
    const { data: equipo, isLoading: loadingEquipo } = useQuery({
        queryKey: ['equipo', equipoId],
        queryFn: () => getEquipo(equipoId!),
        enabled: isEditing,
    });

    const mutation = useMutation({
        mutationFn: (data: CreateEquipoDto) => {
            if (isEditing && equipoId) {
                return updateEquipo(equipoId, data);
            }
            return createEquipo(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['equipos'] });
            setSuccessMsg(isEditing ? 'Equipo actualizado exitosamente' : 'Equipo creado exitosamente');
            setTimeout(() => navigate(-1), 1500);
        },
        onError: (err: Error) => {
            setError(err.message || `Error al ${isEditing ? 'actualizar' : 'crear'} el equipo`);
        },
    });

    const handleSubmit = useCallback(
        (values: EquipoFormValues) => {
            const dto: CreateEquipoDto = {
                hostname: values.especificaciones.hot || undefined,
                ip_address: values.especificaciones.ip || undefined,
                numero_activo: values.equipo.numeroActivo || undefined,
                modelo: values.equipo.modelo || undefined,
                serial: values.equipo.serial,
                tipo_id: values.equipo.tipo_id, 
                almacen_id: almacenId ? Number(almacenId) : undefined,
                sede_id: sedeId ? Number(sedeId) : undefined,
                usuario_pc: values.usuario.usuarioPc || undefined,
                observaciones: values.equipo.observaciones || undefined,
                procesador: values.especificaciones.procesador || undefined,
                ram: values.especificaciones.ram || undefined,
                disco: values.especificaciones.disco || undefined,
                sistema_operativo: values.especificaciones.sistemaOperativo || undefined,
            };

            mutation.mutate(dto);
        },
        [almacenId, mutation, sedeId]
    );

    const initialValues: Partial<EquipoFormValues> | undefined = equipo ? {
        usuario: {
            departamento: departamento, // Se actualizará con el valor real
            nombre: equipo.empleados?.nombre_completo ?? '',
            usuarioPc: equipo.usuario_pc ?? '',
        },
        equipo: {
            numeroActivo: equipo.numero_activo ?? '',
            tipoEquipo: equipo.tipos_de_equipos?.nombre ?? '',
            tipo_id: equipo.tipos_de_equipos?.id ? String(equipo.tipos_de_equipos.id) : '',
            marca: equipo.marcas?.nombre ?? '',
            modelo: equipo.modelo ?? '',
            serial: equipo.serial,
            observaciones: equipo.observaciones ?? '',
        },
        especificaciones: {
            hot: equipo.hostname ?? '',
            ip: equipo.ip_address ?? '',
            procesador: equipo.procesador ?? '',
            ram: equipo.ram ?? '',
            disco: equipo.disco ?? '',
            sistemaOperativo: equipo.sistema_operativo ?? '',
        }
    } : undefined;

    const handleCancel = useCallback(() => {
        if (empresaId && sedeId && almacenId) {
            navigate(`/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacenId}/equipos`);
        } else {
            navigate(-1);
        }
    }, [navigate, empresaId, sedeId, almacenId]);

    const handleGoToAlmacenes = useCallback(() => {
        if (empresaId && sedeId) {
            navigate(`/empresas/${empresaId}/centros/${sedeId}/almacenes`);
        }
    }, [navigate, empresaId, sedeId]);

    const handleAlmacenChange = useCallback((nuevoAlmacenId: string) => {
        if (empresaId && sedeId) {
            const path = isEditing 
                ? `/empresas/${empresaId}/centros/${sedeId}/almacenes/${nuevoAlmacenId}/equipos/${equipoId}/editar`
                : `/empresas/${empresaId}/centros/${sedeId}/almacenes/${nuevoAlmacenId}/equipos/nuevo`;
            navigate(path);
        }
    }, [navigate, empresaId, sedeId, isEditing, equipoId]);

    if (loadingSede || (isEditing && loadingEquipo)) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h5" gutterBottom>
                {isEditing ? 'Editar equipo' : 'Registrar nuevo equipo'}
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            <EquipoForm 
                defaultValues={initialValues}
                onSubmit={handleSubmit} 
                onCancel={handleCancel}
                onGoToAlmacenes={handleGoToAlmacenes}
                almacenes={almacenes}
                almacenIdActual={almacenId}
                onAlmacenChange={handleAlmacenChange}
                departamento={departamento}
                codigoEmpresa={codigoEmpresa}
            />

            <Snackbar
                open={!!successMsg}
                autoHideDuration={1500}
                onClose={() => setSuccessMsg(null)}
            >
                <Alert severity="success">{successMsg}</Alert>
            </Snackbar>
        </Box>
    );
};

export default EquipoFormPage;
