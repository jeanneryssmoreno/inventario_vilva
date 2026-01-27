import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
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
import { getEquipos, deleteEquipo } from '../../../services/equiposService';
import type { Equipo } from '../../../services/equiposService';

const EquiposListPage = () => {
    const { empresaId, sedeId, almacenId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [selectedEquipo, setSelectedEquipo] = useState<Equipo | null>(null);
    const [openModal, setOpenModal] = useState(false);
    const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

    const equiposFiltrados = (equiposRaw as Equipo[]) ?? [];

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
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">
                    Equipos
                    {empresaId && sedeId && almacenId
                        ? ` - Empresa ${empresaId}, Centro ${sedeId}, Almacén ${almacenId}`
                        : ''}
                </Typography>
                {empresaId && sedeId && almacenId && (
                    <Button
                        variant="contained"
                        size="small"
                        onClick={() =>
                            navigate(
                                `/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacenId}/equipos/nuevo`,
                            )
                        }
                    >
                        Nuevo equipo
                    </Button>
                )}
            </Box>
            <Paper>
                <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
                    <Typography variant="body2">
                        Página {page} · Tamaño {pageSize}
                    </Typography>
                    <Box display="flex" gap={1}>
                        <Button
                            size="small"
                            variant="outlined"
                            disabled={page === 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                        >
                            Anterior
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            disabled={(equiposFiltrados.length ?? 0) < pageSize}
                            onClick={() => setPage((p) => p + 1)}
                        >
                            Siguiente
                        </Button>
                    </Box>
                </Box>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>Empresa</TableCell>
                            <TableCell>Centro (Dep)</TableCell>
                            <TableCell>Usuario</TableCell>
                            <TableCell>Host</TableCell>
                            <TableCell>IP</TableCell>
                            <TableCell>N° Activo</TableCell>
                            <TableCell>Equipo (tipo)</TableCell>
                            <TableCell>Marca</TableCell>
                            <TableCell>Modelo</TableCell>
                            <TableCell>Serial</TableCell>
                            <TableCell align="center">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {equiposFiltrados?.map((equipo) => (
                            <TableRow key={equipo.id_equipos} hover>
                                <TableCell>{equipo.sedes?.empresas?.codigo_empresa ?? '-'}</TableCell>
                                <TableCell>{equipo.sedes?.departamento ?? '-'}</TableCell>
                                <TableCell>
                                    {equipo.empleados?.nombre_completo ?? '-'}
                                </TableCell>
                                <TableCell>{equipo.hostname ?? '-'}</TableCell>
                                <TableCell>{equipo.ip_address ?? '-'}</TableCell>
                                <TableCell>{equipo.numero_activo ?? '-'}</TableCell>
                                <TableCell>
                                    {equipo.tipos_de_equipos?.nombre ?? '-'}
                                </TableCell>
                                <TableCell>{equipo.marcas?.nombre ?? '-'}</TableCell>
                                <TableCell>{equipo.modelo ?? '-'}</TableCell>
                                <TableCell>{equipo.serial}</TableCell>
                                <TableCell align="center">
                                    <Tooltip title="Ver detalles">
                                        <IconButton
                                            size="small"
                                            color="info"
                                            onClick={() => handleView(equipo)}
                                        >
                                            <VisibilityIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Editar">
                                        <IconButton
                                            size="small"
                                            color="primary"
                                            onClick={() => handleEdit(equipo)}
                                        >
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Eliminar">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() =>
                                                handleDelete(equipo.id_equipos.toString())
                                            }
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Box display="flex" justifyContent="flex-end" alignItems="center" p={2} gap={1}>
                    <Typography variant="body2">Filas por página:</Typography>
                    <Button size="small" variant={pageSize === 10 ? 'contained' : 'text'} onClick={() => { setPage(1); setPageSize(10); }}>10</Button>
                    <Button size="small" variant={pageSize === 25 ? 'contained' : 'text'} onClick={() => { setPage(1); setPageSize(25); }}>25</Button>
                    <Button size="small" variant={pageSize === 50 ? 'contained' : 'text'} onClick={() => { setPage(1); setPageSize(50); }}>50</Button>
                </Box>
            </Paper>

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
                                        <strong>Host (HOT):</strong>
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
