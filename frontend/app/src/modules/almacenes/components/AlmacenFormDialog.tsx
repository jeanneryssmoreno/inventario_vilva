import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { TextFieldController, useSnackbar } from '../../../components/common';
import { createAlmacen, updateAlmacen } from '../../../services/almacenesService';
import type { Almacen } from '../../../services/almacenesService';
import { getSede } from '../../../services/sedesService';
import { useQuery } from '@tanstack/react-query';

interface AlmacenFormDialogProps {
    open: boolean;
    almacen?: Almacen;
    sedeId?: string; // ID de la sede actual (heredado de URL)
    onClose: () => void;
}

interface AlmacenFormValues {
    nombre: string;
    codigo_almacen: string;
    descripcion: string;
    responsable: string;
}

const AlmacenFormDialog = ({ open, almacen, sedeId, onClose }: AlmacenFormDialogProps) => {
    const queryClient = useQueryClient();
    const { showSuccess, showError } = useSnackbar();
    const isEditing = !!almacen;

    // Obtener información de la sede para mostrar el departamento heredado
    const { data: sede } = useQuery({
        queryKey: ['sede', sedeId || almacen?.sede_id],
        queryFn: () => getSede(sedeId || almacen!.sede_id),
        enabled: !!(sedeId || almacen?.sede_id),
    });

    const { control, handleSubmit, reset } = useForm<AlmacenFormValues>({
        defaultValues: {
            nombre: '',
            codigo_almacen: '',
            descripcion: '',
            responsable: '',
        },
    });

    useEffect(() => {
        if (almacen) {
            reset({
                nombre: almacen.nombre || '',
                codigo_almacen: almacen.codigo || '',
                descripcion: almacen.descripcion || '',
                responsable: almacen.responsable || '',
            });
        } else {
            reset({
                nombre: '',
                codigo_almacen: '',
                descripcion: '',
                responsable: '',
            });
        }
    }, [almacen, reset]);

    const mutation = useMutation({
        mutationFn: (data: AlmacenFormValues) => {
            if (!sedeId && !almacen?.sede_id) {
                throw new Error('Sede ID es requerido');
            }

            const currentSedeId = sedeId || almacen!.sede_id;
            
            const payload = {
                sede_id: currentSedeId,
                nombre: data.nombre,
                codigo_almacen: data.codigo_almacen,
                descripcion: data.descripcion,
                responsable: data.responsable,
            };

            if (isEditing) {
                return updateAlmacen(almacen.id_almacen, payload);
            }
            return createAlmacen(payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['almacenes'] });
            showSuccess(`Almacén ${isEditing ? 'actualizado' : 'creado'} exitosamente`);
            onClose();
        },
        onError: () => {
            showError(`Error al ${isEditing ? 'actualizar' : 'crear'} el almacén`);
        },
    });

    const onSubmit = (data: AlmacenFormValues) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>
                {isEditing ? 'Editar Almacén' : 'Nuevo Almacén'}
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
                            <TextField
                                label="Departamento"
                                value={sede?.departamento || almacen?.departamento || 'Cargando...'}
                                size="small"
                                fullWidth
                                disabled

                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="codigo_almacen"
                                control={control}
                                label="Código"
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="responsable"
                                control={control}
                                label="Responsable"
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextFieldController
                                name="descripcion"
                                control={control}
                                label="Descripción"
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

export default AlmacenFormDialog;
