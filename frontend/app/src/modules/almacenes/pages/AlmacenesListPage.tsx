import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import CircularProgress from '@mui/material/CircularProgress';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import PersonIcon from '@mui/icons-material/Person';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Tooltip from '@mui/material/Tooltip';
import { getAlmacenes, getAlmacenesBySede, deleteAlmacen } from '../../../services/almacenesService';
import type { Almacen } from '../../../services/almacenesService';
import AlmacenFormDialog from '../components/AlmacenFormDialog';

const AlmacenesListPage = () => {
    const { empresaId, sedeId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [formDialog, setFormDialog] = useState<{ open: boolean; almacen?: Almacen }>({ open: false });
    const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    // Si estamos en contexto de sede, cargar solo almacenes de esa sede
    // Si no, cargar todos (futuro: o redireccionar)
    const { data, isLoading, isError } = useQuery<Almacen[]>({
        queryKey: ['almacenes', sedeId],
        queryFn: () => sedeId ? getAlmacenesBySede(sedeId) : getAlmacenes(),
        enabled: !!sedeId || !empresaId, // Cargar solo si hay sede o no estamos en ruta anidada
    });

    const deleteMutation = useMutation({
        mutationFn: deleteAlmacen,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['almacenes'] });
            setSuccessMsg('Almacén eliminado exitosamente');
        },
        onError: (error: any) => {
            console.error('Error al eliminar almacén:', error);
            setErrorMsg(error.message || 'Error al eliminar el almacén. Por favor, intente nuevamente.');
        },
    });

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

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Typography color="error">Error al cargar los almacenes.</Typography>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box display="flex" alignItems="center" gap={2}>
                    {empresaId && sedeId && (
                        <IconButton onClick={() => navigate(`/empresas/${empresaId}/centros`)}>
                            <ArrowBackIcon />
                        </IconButton>
                    )}
                    <Typography variant="h4">
                        Almacenes
                    </Typography>
                </Box>
                {sedeId && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setFormDialog({ open: true })}
                    >
                        Nuevo Almacén
                    </Button>
                )}
            </Box>

            <Grid container spacing={3}>
                {data?.map((almacen) => (
                    <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }} key={almacen.id_almacen.toString()}>
                        <Card
                            variant="outlined"
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.3s',
                                '&:hover': {
                                    boxShadow: 3,
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1, pb: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                                    <WarehouseIcon sx={{ mr: 1.5, mt: 0.5, color: 'primary.main' }} />
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="start">
                                            <Box>
                                                <Typography variant="h6" gutterBottom sx={{ mb: 0 }}>
                                                    {almacen.nombre ?? '-'}
                                                </Typography>
                                                <Chip
                                                    label={almacen.activo ? 'Activo' : 'Inactivo'}
                                                    color={almacen.activo ? 'success' : 'default'}
                                                    size="small"
                                                    sx={{ mt: 0.5 }}
                                                />
                                            </Box>
                                            <Box display="flex" gap={0.5}>
                                                <Tooltip title="Editar">
                                                    <IconButton
                                                        size="small"
                                                        color="primary"
                                                        onClick={() => setFormDialog({ open: true, almacen })}
                                                    >
                                                        <EditIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Eliminar">
                                                    <IconButton
                                                        size="small"
                                                        color="error"
                                                        onClick={() => handleDelete(almacen.id_almacen)}
                                                    >
                                                        <DeleteIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>

                                {/* Mostrar Departamento heredado de la Sede */}
                                {almacen.sede && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <LocationCityIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Departamento:</strong> {almacen.sede.departamento}
                                        </Typography>
                                    </Box>
                                )}

                                {almacen.responsable && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <PersonIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Responsable:</strong> {almacen.responsable}
                                        </Typography>
                                    </Box>
                                )}

                                {almacen.descripcion && (
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                                        "{almacen.descripcion}"
                                    </Typography>
                                )}
                            </CardContent>
                            <CardActions sx={{ p: 2, pt: 0 }}>
                                {empresaId && sedeId && (
                                    <Button
                                        size="medium"
                                        variant="contained"
                                        endIcon={<ArrowForwardIcon />}
                                        fullWidth
                                        onClick={() =>
                                            navigate(
                                                `/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacen.id_almacen}/equipos`,
                                            )
                                        }
                                    >
                                        Ver equipos
                                    </Button>
                                )}
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {sedeId && (
                <AlmacenFormDialog
                    open={formDialog.open}
                    almacen={formDialog.almacen}
                    sedeId={sedeId}
                    onClose={() => setFormDialog({ open: false })}
                />
            )}

            {/* Custom Delete Confirmation Modal */}
            <Dialog open={openDeleteConfirm} onClose={handleCloseDeleteConfirm}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Está seguro de eliminar este almacén? Esta acción no se puede deshacer y fallará si el almacén tiene equipos asociados.</Typography>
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

export default AlmacenesListPage;
