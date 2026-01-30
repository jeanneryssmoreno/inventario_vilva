import { useState, type MouseEvent } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { type Almacen } from '../../../services/almacenesService';

export type EquipoFormValues = {
    usuario: {
        departamento: string;
        nombre: string;
        hot: string;
        ip: string;
    };
    equipo: {
        usuarioPc: string;
        numeroActivo: string;
        tipoEquipo: string;
        marca: string;
        modelo: string;
        serial: string;
    };
    especificaciones: {
        procesador: string;
        ram: string;
        disco: string;
        sistemaOperativo: string;
    };
};

interface EquipoFormProps {
    defaultValues?: Partial<EquipoFormValues>;
    onSubmit: (values: EquipoFormValues) => void;
    onCancel?: () => void;
    onGoToAlmacenes?: () => void;
    almacenes?: Almacen[];
    almacenIdActual?: string;
    onAlmacenChange?: (id: string) => void;
    departamento?: string; // Departamento heredado de la sede (solo lectura)
    codigoEmpresa?: string; // Código de empresa heredado (solo lectura)
}

const EquipoForm = ({ 
    defaultValues, 
    onSubmit, 
    onCancel,
    onGoToAlmacenes,
    almacenes = [],
    almacenIdActual,
    onAlmacenChange,
    departamento = '', 
    codigoEmpresa = '' 
}: EquipoFormProps) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleMenuOpen = (event: MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleSelectAlmacen = (id: string) => {
        onAlmacenChange?.(id);
        handleMenuClose();
    };

    const { control, handleSubmit } = useForm<EquipoFormValues>({
        defaultValues: {
            usuario: {
                departamento: departamento, // Heredado de la sede
                nombre: '',
                hot: '',
                ip: '',
            },
            equipo: {
                usuarioPc: '',
                numeroActivo: '',
                tipoEquipo: '',
                marca: '',
                modelo: '',
                serial: '',
            },
            especificaciones: {
                procesador: '',
                ram: '',
                disco: '',
                sistemaOperativo: '',
            },
            ...defaultValues,
        },
    });

    return (
        <Box component={Paper} sx={{ p: 3 }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Sección superior: Información del usuario */}
                <Box mb={3}>``
                    <Typography variant="h6" gutterBottom>
                        Información del usuario
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                label="Código Empresa"
                                value={codigoEmpresa}
                                fullWidth
                                size="small"
                                disabled
                                helperText="Heredado de la empresa (solo lectura)"
                                sx={{
                                    '& .MuiInputBase-input.Mui-disabled': {
                                        WebkitTextFillColor: 'rgba(0, 0, 0, 0.7)',
                                    },
                                }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="usuario.departamento"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Departamento"
                                        fullWidth
                                        size="small"
                                        disabled
                                        helperText="Heredado de la sede (solo lectura)"
                                        sx={{
                                            '& .MuiInputBase-input.Mui-disabled': {
                                                WebkitTextFillColor: 'rgba(0, 0, 0, 0.7)',
                                            },
                                        }}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="usuario.nombre"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Usuario"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="usuario.hot"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="HOST"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="usuario.ip"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="IP"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>

                {/* Sección media: Información del equipo */}
                <Box mb={3}>
                    <Typography variant="h6" gutterBottom>
                        Información del equipo
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.usuarioPc"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Usuario PC"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.numeroActivo"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Número de Activo #"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.tipoEquipo"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Equipo (tipo)"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.marca"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Marca"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.modelo"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Modelo"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="equipo.serial"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Serial"
                                        fullWidth
                                        size="small"
                                        required
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>

                {/* Sección inferior: Especificaciones técnicas */}
                <Box mb={3}>
                    <Typography variant="h6" gutterBottom>
                        Especificaciones técnicas
                    </Typography>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="especificaciones.procesador"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Procesador"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="especificaciones.ram"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="RAM"
                                        fullWidth
                                        size="small"
                                        placeholder="Ej: 16 GB"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="especificaciones.disco"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Disco"
                                        fullWidth
                                        size="small"
                                        placeholder="Ej: 512 GB SSD"
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Controller
                                name="especificaciones.sistemaOperativo"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="S.O (Sistema Operativo)"
                                        fullWidth
                                        size="small"
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>

                <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
                    <Button variant="outlined" color="inherit" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button 
                        variant="outlined" 
                        color="warning" 
                        onClick={handleMenuOpen}
                        endIcon={<ArrowDropDownIcon />}
                    >
                        Almacén: {almacenes.find(a => a.id_almacen === almacenIdActual)?.nombre || 'Seleccionar'}
                    </Button>
                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleMenuClose}
                        anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'left',
                        }}
                        transformOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                    >
                        <MenuItem onClick={onGoToAlmacenes} sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                            Ver todos los almacenes...
                        </MenuItem>
                        {almacenes.map((almacen) => (
                            <MenuItem 
                                key={almacen.id_almacen} 
                                onClick={() => handleSelectAlmacen(almacen.id_almacen)}
                                selected={almacen.id_almacen === almacenIdActual}
                            >
                                {almacen.nombre}
                            </MenuItem>
                        ))}
                    </Menu>
                    <Button type="submit" variant="contained" color="primary">
                        Guardar
                    </Button>
                </Box>
            </form>
        </Box>
    );
};

export default EquipoForm;
