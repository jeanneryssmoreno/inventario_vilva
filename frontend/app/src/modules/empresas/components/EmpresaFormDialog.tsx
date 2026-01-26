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
import { TextFieldController, useSnackbar } from '../../../components/common';
import { createEmpresa, updateEmpresa } from '../../../services/empresasService';
import type { Empresa } from '../../../services/empresasService';

interface EmpresaFormDialogProps {
    open: boolean;
    empresa?: Empresa;
    onClose: () => void;
}

interface EmpresaFormValues {
    nombre: string;
    codigo_empresa: string;
    nit: string;
    telefono: string;
    direccion: string;
}

const EmpresaFormDialog = ({ open, empresa, onClose }: EmpresaFormDialogProps) => {
    const queryClient = useQueryClient();
    const { showSuccess, showError } = useSnackbar();
    const isEditing = !!empresa;

    const { control, handleSubmit, reset, formState: { errors } } = useForm<EmpresaFormValues>({
        defaultValues: {
            nombre: '',
            codigo_empresa: '',
            nit: '',
            telefono: '',
            direccion: '',
        },
    });

    useEffect(() => {
        if (empresa) {
            reset({
                nombre: empresa.nombre,
                codigo_empresa: empresa.identificador || '',
                nit: empresa.nit || '',
                telefono: empresa.telefono || '',
                direccion: empresa.direccion || '',
            });
        } else {
            reset({
                nombre: '',
                codigo_empresa: '',
                nit: '',
                telefono: '',
                direccion: '',
            });
        }
    }, [empresa, reset]);

    const mutation = useMutation({
        mutationFn: (data: EmpresaFormValues) => {
            if (isEditing) {
                return updateEmpresa(empresa.id, data);
            }
            return createEmpresa(data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['empresas'] });
            showSuccess(`Empresa ${isEditing ? 'actualizada' : 'creada'} exitosamente`);
            onClose();
        },
        onError: () => {
            showError(`Error al ${isEditing ? 'actualizar' : 'crear'} la empresa`);
        },
    });

    const onSubmit = (data: EmpresaFormValues) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>
                {isEditing ? 'Editar Empresa' : 'Nueva Empresa'}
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
                                name="codigo_empresa"
                                control={control}
                                label="Código"
                                textFieldProps={{ size: 'small' }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="nit"
                                control={control}
                                label="R.I.F *"
                                rules={{
                                    required: 'El R.I.F es requerido',
                                    pattern: {
                                        value: /^[0-9-]+$/,
                                        message: 'El R.I.F solo puede contener números y guiones',
                                    },
                                }}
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

export default EmpresaFormDialog;
