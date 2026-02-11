import { useState, useEffect, type MouseEvent } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import { type Almacen } from '../../../services/almacenesService';
import { getTiposEquipos } from '../../../services/tiposEquiposService';
import { useQuery } from '@tanstack/react-query';

export type EquipoFormValues = {
    usuario: {
        departamento: string;
        nombre: string;
        usuarioPc: string;
    };
    equipo: {
        numeroActivo: string;
        tipoEquipo: string;
        tipo_id?: string; // ID del tipo seleccionado
        marca: string;
        modelo: string;
        serial: string;
        observaciones?: string;
    };
    especificaciones: {
        hot: string;
        ip: string;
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
    const [warehouseFilter, setWarehouseFilter] = useState('');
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

    const filteredAlmacenes = almacenes.filter(a => 
        (a.nombre?.toLowerCase() || '').includes(warehouseFilter.toLowerCase()) || 
        (a.codigo?.toLowerCase() || '').includes(warehouseFilter.toLowerCase())
    );

    const { control, handleSubmit, setValue, watch } = useForm<EquipoFormValues>({
        defaultValues: {
            usuario: {
                departamento: departamento, // Heredado de la sede
                nombre: '',
                usuarioPc: '',
            },
            equipo: {
                numeroActivo: '',
                tipoEquipo: '',
                tipo_id: '',
                marca: '',
                modelo: '',
                serial: '',
                observaciones: '',
            },
            especificaciones: {
                hot: '',
                ip: '',
                procesador: '',
                ram: '',
                disco: '',
                sistemaOperativo: '',
            },
            ...defaultValues,
        },
    });

    const { data: tiposEquipos = [] } = useQuery({
        queryKey: ['tiposEquipos'],
        queryFn: getTiposEquipos,
    });

    // Detectar si el tipo seleccionado es CPU
    const selectedTipoId = watch('equipo.tipo_id');
    const selectedTipo = tiposEquipos.find(t => t.id_tipos_equipos === selectedTipoId);
    const isCPU = selectedTipo?.nombre?.toLowerCase() === 'cpu';

    // Limpiar especificaciones cuando no es CPU
    useEffect(() => {
        if (!isCPU && selectedTipoId) {
            setValue('especificaciones.hot', '');
            setValue('especificaciones.ip', '');
            setValue('especificaciones.procesador', '');
            setValue('especificaciones.ram', '');
            setValue('especificaciones.disco', '');
            setValue('especificaciones.sistemaOperativo', '');
        }
    }, [isCPU, selectedTipoId, setValue]);

    return (
        <Box component={Paper} sx={{ p: 3, position: 'relative' }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Sección superior: Información del usuario */}
                <Box mb={3}>
                    <Typography variant="h6" gutterBottom>
                        Información del usuario
                    </Typography>
                    
                    {/* Header Action for changing warehouse */}
                    <Box sx={{ position: 'absolute', top: 24, right: 24, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button 
                            variant="text" 
                            size="small"
                            color="inherit" 
                            onClick={handleMenuOpen}
                            startIcon={<EditIcon fontSize="small" />}
                            sx={{ textTransform: 'none', color: 'text.secondary' }}
                        >
                            {almacenes.find(a => a.id_almacen === almacenIdActual)?.nombre || 'Seleccionar Almacén'}
                        </Button>
                        <Menu
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleMenuClose}
                            PaperProps={{ sx: { width: 300, maxHeight: 400 } }}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                        >
                            <Box sx={{ p: 1, position: 'sticky', top: 0, bgcolor: 'background.paper', zIndex: 1 }}>
                                <TextField 
                                    size="small" 
                                    fullWidth 
                                    placeholder="Buscar almacén..." 
                                    value={warehouseFilter}
                                    onChange={(e) => setWarehouseFilter(e.target.value)}
                                    autoFocus
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchIcon fontSize="small" color="action" />
                                            </InputAdornment>
                                        )
                                    }}
                                />
                            </Box>
                            
                            <MenuItem onClick={onGoToAlmacenes} sx={{ fontStyle: 'italic', color: 'text.secondary', fontSize: '0.875rem' }}>
                                Ver todos los almacenes...
                            </MenuItem>
                            
                            {filteredAlmacenes.map((almacen) => (
                                <MenuItem 
                                    key={almacen.id_almacen} 
                                    onClick={() => handleSelectAlmacen(almacen.id_almacen)}
                                    selected={almacen.id_almacen === almacenIdActual}
                                >
                                    {almacen.nombre}
                                </MenuItem>
                            ))}
                            {filteredAlmacenes.length === 0 && (
                                <MenuItem disabled>
                                    <Typography variant="body2" color="text.secondary">No se encontraron almacenes</Typography>
                                </MenuItem>
                            )}
                        </Menu>
                    </Box>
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
                                name="usuario.usuarioPc"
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
                    </Grid>
                </Box>

                <Box mb={3}>
                    <Typography variant="h6" gutterBottom>
                        Información del equipo
                    </Typography>
                    <Grid container spacing={2}>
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
                                name="equipo.tipo_id"
                                control={control}
                                render={({ field }) => (
                                    <FormControl fullWidth size="small">
                                        <InputLabel id="tipo-equipo-label">Equipo (tipo)</InputLabel>
                                        <Select
                                            {...field}
                                            labelId="tipo-equipo-label"
                                            label="Equipo (tipo)"
                                            value={field.value || ''}
                                            onChange={(e) => {
                                                const selectedId = e.target.value;
                                                const selectedName = tiposEquipos.find(t => t.id_tipos_equipos === selectedId)?.nombre || '';
                                                field.onChange(selectedId);
                                                // Update hidden 'tipoEquipo' name field if needed
                                                setValue('equipo.tipoEquipo', selectedName);
                                            }}
                                        >
                                            {tiposEquipos.map((tipo) => (
                                                <MenuItem key={tipo.id_tipos_equipos} value={tipo.id_tipos_equipos}>
                                                    {tipo.nombre}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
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
                        <Grid size={{ xs: 12 }}>
                            <Controller
                                name="equipo.observaciones"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Observaciones"
                                        fullWidth
                                        size="small"
                                        multiline
                                        rows={3}
                                        placeholder="Comentarios adicionales sobre el equipo..."
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>
                </Box>


                {/* Sección inferior: Especificaciones técnicas (solo para CPU) */}
                {isCPU && (
                    <Box mb={3}>
                        <Typography variant="h6" gutterBottom>
                            Especificaciones técnicas
                        </Typography>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Controller
                                    name="especificaciones.hot"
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
                                    name="especificaciones.ip"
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
                )}

                <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
                    <Button variant="outlined" color="inherit" onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="contained" color="primary">
                        Guardar
                    </Button>
                </Box>
            </form>
        </Box>
    );
};

export default EquipoForm;
