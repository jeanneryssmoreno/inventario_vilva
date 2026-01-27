import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import PersonIcon from '@mui/icons-material/Person';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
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
import { alpha } from '@mui/material/styles';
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
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
                        Almacenes
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Gestiona los inventarios físicos y los responsables de cada depósito.
                    </Typography>
                </Box>
                {sedeId && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setFormDialog({ open: true })}
                        sx={{ height: 'fit-content' }}
                    >
                        Nuevo Almacén
                    </Button>
                )}
            </Box>

            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Grid container spacing={3} sx={{ pb: 12, width: '100%', maxWidth: 1200, m: 0 }}>
                {data?.map((almacen) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={almacen.id_almacen.toString()}>
                        <Card
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1, p: 1.5 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                    <Box sx={{ 
                                        width: 32, 
                                        height: 32, 
                                        borderRadius: '8px', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'center',
                                        backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.1),
                                        color: 'primary.main'
                                    }}>
                                        <WarehouseIcon sx={{ fontSize: 18 }} />
                                    </Box>
                                    <Box display="flex" gap={0.5}>
                                        <Tooltip title="Editar">
                                            <IconButton
                                                size="small"
                                                onClick={() => setFormDialog({ open: true, almacen })}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05) } }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Eliminar">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleDelete(almacen.id_almacen)}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: (theme) => alpha(theme.palette.error.main, 0.05) } }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </Box>

                                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                                    {almacen.nombre}
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                    <Chip
                                        label={almacen.activo ? 'Activo' : 'Inactivo'}
                                        size="small"
                                        sx={{ 
                                            fontWeight: 600,
                                            height: 24,
                                            backgroundColor: (theme) => almacen.activo ? theme.palette.success.light : alpha(theme.palette.text.secondary, 0.1),
                                            color: (theme) => almacen.activo ? theme.palette.success.main : 'text.secondary',
                                        }}
                                    />
                                    {almacen.codigo && (
                                        <Chip
                                            label={almacen.codigo}
                                            size="small"
                                            variant="outlined"
                                            sx={{ height: 24, fontWeight: 500, borderColor: 'divider' }}
                                        />
                                    )}
                                </Box>

                                <Grid container spacing={1.5} sx={{ minHeight: 70 }}>
                                    {almacen.responsable && (
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
                                                Responsable
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <PersonIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {almacen.responsable}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    )}
                                    {almacen.sede && (
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
                                                Ubicación
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <LocationCityIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {almacen.sede.departamento}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    )}
                                </Grid>
                            </CardContent>
                            
                            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                                <Button
                                    variant="text"
                                    size="small"
                                    endIcon={<ArrowForwardIcon fontSize="small" />}
                                    fullWidth
                                    onClick={() =>
                                        navigate(
                                            `/empresas/${empresaId}/centros/${sedeId}/almacenes/${almacen.id_almacen}/equipos`,
                                        )
                                    }
                                    sx={{ 
                                        justifyContent: 'space-between',
                                        py: 0.5,
                                        fontWeight: 700,
                                        '&:hover': { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05) }
                                    }}
                                >
                                    Ver equipos
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                ))}
                </Grid>
            </Box>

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
