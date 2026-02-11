import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import CircularProgress from '@mui/material/CircularProgress';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Chip from '@mui/material/Chip';
import { getEquipos, deleteEquipo } from '../../../services/equiposService';
import { getAlmacen } from '../../../services/almacenesService';
import { getTiposEquipos } from '../../../services/tiposEquiposService';
import type { Equipo } from '../../../services/equiposService';

import { alpha, useTheme } from '@mui/material/styles';

const EquiposListPage = () => {
    const { empresaId, sedeId, almacenId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const theme = useTheme();
    const [selectedEquipo, setSelectedEquipo] = useState<Equipo | null>(null);
    const [openModal, setOpenModal] = useState(false);
    const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    
    // Estados para filtros
    const [searchTerm, setSearchTerm] = useState('');
    const [tipoFilter, setTipoFilter] = useState('');

    const filters = {
        almacen_id: almacenId ? Number(almacenId) : undefined,
        sede_id: sedeId ? Number(sedeId) : undefined,
        page: 1,
        pageSize: 25,
    };

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const filtersWithPagination = {
        ...filters,
        page,
        pageSize,
    };

    const { data: equiposRaw, isLoading, isError } = useQuery({
        queryKey: ['equipos', filtersWithPagination],
        queryFn: () => getEquipos(filtersWithPagination),
    });

    // Query para obtener datos del almacén
    const { data: almacen } = useQuery({
        queryKey: ['almacen', almacenId],
        queryFn: () => getAlmacen(almacenId!),
        enabled: !!almacenId,
    });

    // Query para obtener tipos de equipos
    const { data: tiposEquipos = [] } = useQuery({
        queryKey: ['tiposEquipos'],
        queryFn: getTiposEquipos,
    });


    const equiposFiltrados = ((equiposRaw as Equipo[]) ?? []).filter((equipo) => {
        // Filtro por búsqueda (serial o hostname)
        const matchesSearch = !searchTerm || 
            equipo.serial?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            equipo.hostname?.toLowerCase().includes(searchTerm.toLowerCase());

        // Filtro por tipo
        const matchesTipo = !tipoFilter || equipo.tipos_de_equipos?.id === Number(tipoFilter);

        return matchesSearch && matchesTipo;
    });

    const deleteMutation = useMutation({
        mutationFn: deleteEquipo,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['equipos'] });
            setSuccessMsg('Equipo eliminado exitosamente');
        },
        onError: (error: any) => {
            console.error('Error al eliminar equipo:', error);
            setErrorMsg(error.message || 'Error al eliminar el equipo. Por favor, intente nuevamente.');
        },
    });

    const handleView = (equipo: Equipo) => {
        setSelectedEquipo(equipo);
        setOpenModal(true);
    };

    const handleEdit = (equipo: Equipo) => {
        navigate(
            `/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacenId}/equipos/${equipo.id_equipos}/editar`,
        );
    };

    const handleDelete = (id: string) => {
        setIdToDelete(id);
        setOpenDeleteConfirm(true);
    };

    const handleConfirmDelete = () => {
        if (idToDelete) {
            deleteMutation.mutate(idToDelete);
            setOpenDeleteConfirm(false);
            setIdToDelete(null);
        }
    };

    const handleCloseDeleteConfirm = () => {
        setOpenDeleteConfirm(false);
        setIdToDelete(null);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedEquipo(null);
    };

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Typography color="error">Error al cargar los equipos.</Typography>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
                        Equipos {almacen && `- ${almacen.nombre}`}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {almacen 
                            ? `Listado de equipos del almacén ${almacen.nombre}` 
                            : 'Listado completo de hardware y dispositivos tecnológicos.'
                        }
                    </Typography>
                </Box>
                {empresaId && sedeId && almacenId && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() =>
                            navigate(
                                `/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacenId}/equipos/nuevo`,
                            )
                        }
                        sx={{ height: 'fit-content' }}
                    >
                        Nuevo equipo
                    </Button>
                )}
            </Box>

            {/* Filtros */}
            <Box sx={{ mb: 3 }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Buscar por serial o hostname..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon fontSize="small" />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Tipo de Equipo</InputLabel>
                            <Select
                                value={tipoFilter}
                                label="Tipo de Equipo"
                                onChange={(e) => setTipoFilter(e.target.value)}
                            >
                                <MenuItem value="">Todos</MenuItem>
                                {tiposEquipos.map((tipo) => (
                                    <MenuItem key={tipo.id_tipos_equipos} value={tipo.id_tipos_equipos}>
                                        {tipo.nombre}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    {(searchTerm || tipoFilter) && (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <Button
                                fullWidth
                                variant="outlined"
                                size="small"
                                onClick={() => {
                                    setSearchTerm('');
                                    setTipoFilter('');
                                }}
                            >
                                Limpiar filtros
                            </Button>
                        </Grid>
                    )}
                </Grid>
            </Box>

            <Card sx={{ overflow: 'hidden' }}>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: alpha(theme.palette.background.default, 0.5) }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, px: 1 }}>
                        Página {page}
                    </Typography>
                    <Box display="flex" gap={1}>
                        <Button
                            size="small"
                            variant="outlined"
                            disabled={page === 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            sx={{ borderRadius: '8px' }}
                        >
                            Anterior
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            disabled={(equiposFiltrados.length ?? 0) < pageSize}
                            onClick={() => setPage((p) => p + 1)}
                            sx={{ borderRadius: '8px' }}
                        >
                            Siguiente
                        </Button>
                    </Box>
                </Box>
                
                <Box sx={{ overflowX: 'auto' }}>
                    <Table size="medium">
                        <TableHead>
                            <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.02) }}>
                                <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Usuario / Host</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>IP / Activo</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Tipo / Marca</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Modelo / Serial</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 700, color: 'text.secondary' }}>Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {equiposFiltrados?.map((equipo) => (
                                <TableRow key={equipo.id_equipos} hover sx={{ '&:last-child td': { border: 0 } }}>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {equipo.empleados?.nombre_completo ?? '-'}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {equipo.hostname ?? '-'}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {equipo.ip_address ?? '-'}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Activo: {equipo.numero_activo ?? '-'}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">
                                            {equipo.tipos_de_equipos?.nombre ?? '-'}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {equipo.marcas?.nombre ?? '-'}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">
                                            {equipo.modelo ?? '-'}
                                        </Typography>
                                        <Typography variant="caption" sx={{ fontFamily: 'monospace', color: 'primary.main' }}>
                                            {equipo.serial}
                                        </Typography>
                                    </TableCell>
                                    <TableCell align="center">
                                        <Box display="flex" justifyContent="center" gap={0.5}>
                                            <Tooltip title="Ver detalles">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleView(equipo)}
                                                    sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.05) } }}
                                                >
                                                    <VisibilityIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Editar">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleEdit(equipo)}
                                                    sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.05) } }}
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Eliminar">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleDelete(equipo.id_equipos.toString())}
                                                    sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: alpha(theme.palette.error.main, 0.05) } }}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Box>
                
                <Box display="flex" justifyContent="flex-end" alignItems="center" p={2} gap={1} borderTop="1px solid" borderColor="divider">
                    <Typography variant="caption" sx={{ fontWeight: 600, mr: 2 }}>Filas por página:</Typography>
                    {[10, 25, 50].map((size) => (
                        <Button 
                            key={size}
                            size="small" 
                            variant={pageSize === size ? 'contained' : 'text'} 
                            onClick={() => { setPage(1); setPageSize(size); }}
                            sx={{ minWidth: 40, height: 32, borderRadius: '8px' }}
                        >
                            {size}
                        </Button>
                    ))}
                </Box>
            </Card>

            <Dialog open={openModal} onClose={handleCloseModal} maxWidth="md" fullWidth>
                <DialogTitle>
                    Detalles del Equipo
                </DialogTitle>
                <DialogContent>
                    {selectedEquipo && (
                        <Box sx={{ pt: 2 }}>
                            <Typography variant="h6" gutterBottom color="primary">
                                Información del Usuario
                            </Typography>
                            <Grid container spacing={2} sx={{ mb: 3 }}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Empresa:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.sedes?.empresas?.nombre} ({selectedEquipo.sedes?.empresas?.codigo_empresa})
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Centro (Departamento):</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.sedes?.nombre} ({selectedEquipo.sedes?.departamento})
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Usuario:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.empleados?.nombre_completo ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Host (HOST):</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.hostname ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>IP:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.ip_address ?? '-'}
                                    </Typography>
                                </Grid>
                            </Grid>

                            <Divider sx={{ my: 2 }} />

                            <Typography variant="h6" gutterBottom color="primary">
                                Información del Equipo
                            </Typography>
                            <Grid container spacing={2} sx={{ mb: 3 }}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Número de Activo:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.numero_activo ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Tipo de Equipo:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.tipos_de_equipos?.nombre ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Marca:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.marcas?.nombre ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Modelo:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.modelo ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Serial:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.serial}
                                    </Typography>
                                </Grid>
                            </Grid>

                            <Divider sx={{ my: 2 }} />

                             <Typography variant="h6" gutterBottom color="primary">
                                Especificaciones Técnicas
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Usuario PC:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.usuario_pc ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Procesador:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.procesador ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>RAM:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.ram ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Disco:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.disco ?? '-'}
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Sistema Operativo:</strong>
                                    </Typography>
                                    <Typography variant="body1">
                                        {selectedEquipo.sistema_operativo ?? '-'}
                                    </Typography>
                                </Grid>
                                {selectedEquipo.observaciones && (
                                    <Grid size={{ xs: 12 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Observaciones:</strong>
                                        </Typography>
                                        <Typography variant="body1">
                                            {selectedEquipo.observaciones}
                                        </Typography>
                                    </Grid>
                                )}
                            </Grid>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseModal}>Cerrar</Button>
                    {selectedEquipo && (
                        <Button
                            variant="contained"
                            onClick={() => {
                                handleCloseModal();
                                handleEdit(selectedEquipo);
                            }}
                        >
                            Editar
                        </Button>
                    )}
                </DialogActions>
            </Dialog>

            {/* Custom Delete Confirmation Modal */}
            <Dialog open={openDeleteConfirm} onClose={handleCloseDeleteConfirm}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Está seguro de eliminar este equipo? Esta acción no se puede deshacer.</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDeleteConfirm} color="inherit">
                        Cancelar
                    </Button>
                    <Button onClick={handleConfirmDelete} color="error" variant="contained">
                        Eliminar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Feedback Snackbars */}
            <Snackbar
                open={!!successMsg}
                autoHideDuration={3000}
                onClose={() => setSuccessMsg(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity="success" sx={{ width: '100%' }} onClose={() => setSuccessMsg(null)}>
                    {successMsg}
                </Alert>
            </Snackbar>

            <Snackbar
                open={!!errorMsg}
                autoHideDuration={5000}
                onClose={() => setErrorMsg(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity="error" sx={{ width: '100%' }} onClose={() => setErrorMsg(null)}>
                    {errorMsg}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default EquiposListPage;
