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

import { alpha, useTheme } from '@mui/material/styles';

const EmpresaFormDialog = ({ open, empresa, onClose }: EmpresaFormDialogProps) => {
    const queryClient = useQueryClient();
    const theme = useTheme();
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
        <Dialog 
            open={open} 
            onClose={onClose} 
            maxWidth="sm" 
            fullWidth
            PaperProps={{
                sx: { borderRadius: '20px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }
            }}
        >
            <DialogTitle sx={{ 
                p: 3, 
                pb: 2, 
                fontWeight: 800, 
                fontSize: '1.5rem', 
                letterSpacing: '-0.5px',
                bgcolor: alpha(theme.palette.primary.main, 0.02)
            }}>
                {isEditing ? 'Editar Empresa' : 'Nueva Empresa'}
            </DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent sx={{ p: 3 }}>
                    <Grid container spacing={2.5}>
                        <Grid size={{ xs: 12 }}>
                            <TextFieldController
                                name="nombre"
                                control={control}
                                label="Nombre de la empresa *"
                                rules={{ required: 'El nombre es requerido' }}
                                textFieldProps={{ 
                                    size: 'medium',
                                    placeholder: 'Ej: Vilva S.A.C'
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextFieldController
                                name="codigo_empresa"
                                control={control}
                                label="Identificador / Código"
                                textFieldProps={{ 
                                    size: 'medium',
                                    placeholder: 'Ej: VIL-001'
                                }}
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
                                        value: /^[VJEPG]-\d{8}-\d$/,
                                        message: 'Formato inválido. Debe ser: Letra-12345678-0 (Ej: J-12345678-0)',
                                    },
                                }}
                                textFieldProps={{ 
                                    size: 'medium',
                                    placeholder: 'J-12345678-0',
                                    helperText: 'Formato: V, J, E, P o G seguido de 8 dígitos y 1 dígito verificador'
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextFieldController
                                name="telefono"
                                control={control}
                                label="Teléfono de contacto"
                                textFieldProps={{ 
                                    size: 'medium',
                                    placeholder: '+58 212 ...'
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextFieldController
                                name="direccion"
                                control={control}
                                label="Dirección fiscal"
                                textFieldProps={{
                                    size: 'medium',
                                    multiline: true,
                                    rows: 3,
                                    placeholder: 'Ubicación completa...'
                                }}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 1 }}>
                    <Button onClick={onClose} disabled={mutation.isPending} sx={{ fontWeight: 600 }}>
                        Cancelar
                    </Button>
                    <LoadingButton
                        type="submit"
                        variant="contained"
                        loading={mutation.isPending}
                        sx={{ 
                            px: 4, 
                            borderRadius: '12px',
                            fontWeight: 700,
                            boxShadow: theme.shadows[4]
                        }}
                    >
                        {isEditing ? 'Guardar cambios' : 'Crear empresa'}
                    </LoadingButton>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default EmpresaFormDialog;
