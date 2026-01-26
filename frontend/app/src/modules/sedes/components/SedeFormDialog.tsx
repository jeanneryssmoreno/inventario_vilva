import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { TextFieldController, useSnackbar } from '../../../components/common';
import { createSede, updateSede } from '../../../services/sedesService';
import type { Sede } from '../../../services/sedesService';
import { getEmpresaById } from '../../../services/empresasService';

interface SedeFormDialogProps {
    open: boolean;
    sede?: Sede;
    empresaId?: string;
    onClose: () => void;
}

interface SedeFormValues {
    nombre: string;
    codigo_sede: string;
    departamento: string;
    direccion: string;
    telefono: string;
}

const SedeFormDialog = ({ open, sede, empresaId, onClose }: SedeFormDialogProps) => {
    const queryClient = useQueryClient();
    const { showSuccess, showError } = useSnackbar();
    const isEditing = !!sede;

    // Obtener información de la empresa para mostrar el código heredado
    const { data: empresa } = useQuery({
        queryKey: ['empresa', empresaId || sede?.empresa_id],
        queryFn: () => getEmpresaById((empresaId || sede?.empresa_id) as string),
        enabled: !!(empresaId || sede?.empresa_id),
    });

    const { control, handleSubmit, reset } = useForm<SedeFormValues>({
        defaultValues: {
            nombre: '',
            codigo_sede: '',
            departamento: '',
            direccion: '',
            telefono: '',
        },
    });

    useEffect(() => {
        if (sede) {
            reset({
                nombre: sede.nombre || '',
                codigo_sede: sede.codigo_sede || '',
                departamento: sede.departamento || '',
                direccion: sede.direccion || '',
                telefono: '', // No tenemos telefono en el modelo actual
            });
        } else {
            reset({
                nombre: '',
                codigo_sede: '',
                departamento: '',
                direccion: '',
                telefono: '',
            });
        }
    }, [sede, reset]);

    const mutation = useMutation({
        mutationFn: (data: SedeFormValues) => {
            const empresaIdValue = empresaId || sede?.empresa_id;
            const sedeData = {
                nombre: data.nombre,
                codigo_sede: data.codigo_sede,
                departamento: data.departamento, // Ahora enviamos departamento directamente
                direccion: data.direccion,
                ...(empresaIdValue && { empresa_id: empresaIdValue }),
            };

            if (isEditing) {
                return updateSede(sede.id_sedes, sedeData);
            }
            return createSede(sedeData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sedes'] });
            showSuccess(`Centro ${isEditing ? 'actualizado' : 'creado'} exitosamente`);
            onClose();
        },
        onError: () => {
            showError(`Error al ${isEditing ? 'actualizar' : 'crear'} el centro`);
        },
    });

    const onSubmit = (data: SedeFormValues) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>
                {isEditing ? 'Editar Centro' : 'Nuevo Centro'}
            </DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="nombre"
                                control={control}
                                label="Nombre *"
                                rules={{ required: 'El nombre es requerido' }}
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="codigo_sede"
                                control={control}
                                label="Código"
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                label="Código Empresa"
                                value={empresa?.identificador || sede?.codigo_empresa || 'Cargando...'}
                                size="small"
                                fullWidth
                                disabled
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="departamento"
                                control={control}
                                label="Departamento *"
                                rules={{ required: 'El departamento es requerido' }}
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="telefono"
                                control={control}
                                label="Teléfono"
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextFieldController
                                name="direccion"
                                control={control}
                                label="Dirección"
                                textFieldProps={{
                                    size: 'small',
                                    multiline: true,
                                    rows: 2,
                                }}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={mutation.isPending}>
                        Cancelar
                    </Button>
                    <LoadingButton
                        type="submit"
                        variant="contained"
                        loading={mutation.isPending}
                    >
                        {isEditing ? 'Actualizar' : 'Crear'}
                    </LoadingButton>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default SedeFormDialog;
