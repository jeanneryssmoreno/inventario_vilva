import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import PlaceIcon from '@mui/icons-material/Place';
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
import { getSedes, getSedesByEmpresa, deleteSede } from '../../../services/sedesService';
import type { Sede } from '../../../services/sedesService';
import SedeFormDialog from '../components/SedeFormDialog';

const SedesListPage = () => {
    const navigate = useNavigate();
    const { empresaId } = useParams();
    const queryClient = useQueryClient();
    const [formDialog, setFormDialog] = useState<{ open: boolean; sede?: Sede }>({ open: false });
    const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const { data, isLoading, isError } = useQuery<Sede[]>({
        queryKey: ['sedes', empresaId],
        queryFn: () => empresaId ? getSedesByEmpresa(empresaId) : getSedes(),
    });

    const deleteMutation = useMutation({
        mutationFn: deleteSede,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sedes'] });
            setSuccessMsg('Centro eliminado exitosamente');
        },
        onError: (error: any) => {
            console.error('Error al eliminar sede:', error);
            setErrorMsg(error.message || 'Error al eliminar el centro. Por favor, intente nuevamente.');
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
            <Typography color="error" variant="body1">
                Ocurrió un error al cargar las sedes.
            </Typography>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
                        {empresaId ? 'Centros de la Empresa' : 'Centros'}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Gestiona los centros de distribución y sedes operativas.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setFormDialog({ open: true })}
                    sx={{ height: 'fit-content' }}
                >
                    Nuevo Centro
                </Button>
            </Box>

            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Grid container spacing={3} sx={{ pb: 12, width: '100%', maxWidth: 1200, m: 0 }}>
                {data?.map((sede) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={sede.id_sedes}>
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
                                        <LocationOnIcon sx={{ fontSize: 18 }} />
                                    </Box>
                                    <Box display="flex" gap={0.5}>
                                        <Tooltip title="Editar">
                                            <IconButton
                                                size="small"
                                                onClick={() => setFormDialog({ open: true, sede })}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05) } }}
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Eliminar">
                                            <IconButton
                                                size="small"
                                                onClick={() => handleDelete(sede.id_sedes)}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: (theme) => alpha(theme.palette.error.main, 0.05) } }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </Box>

                                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                                    {sede.nombre}
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                    <Chip
                                        label={sede.activo ? 'Activo' : 'Inactivo'}
                                        size="small"
                                        sx={{ 
                                            fontWeight: 600,
                                            height: 24,
                                            backgroundColor: (theme) => sede.activo ? theme.palette.success.light : alpha(theme.palette.text.secondary, 0.1),
                                            color: (theme) => sede.activo ? theme.palette.success.main : 'text.secondary',
                                        }}
                                    />
                                    {sede.codigo_sede && (
                                        <Chip
                                            label={sede.codigo_sede}
                                            size="small"
                                            variant="outlined"
                                            sx={{ height: 24, fontWeight: 500, borderColor: 'divider' }}
                                        />
                                    )}
                                </Box>

                                <Grid container spacing={1.5} sx={{ minHeight: 70 }}>
                                    {sede.departamento && (
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
                                                Departamento
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <LocationCityIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                                                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                    {sede.departamento}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    )}
                                    {sede.direccion && (
                                        <Grid size={{ xs: 12 }}>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
                                                Dirección
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <PlaceIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                                                <Typography 
                                                    variant="body2" 
                                                    sx={{ 
                                                        fontWeight: 500, 
                                                        whiteSpace: 'nowrap', 
                                                        overflow: 'hidden', 
                                                        textOverflow: 'ellipsis' 
                                                    }}
                                                >
                                                    {sede.direccion}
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
                                    onClick={() => navigate(`/empresas/${empresaId || sede.empresa_id}/centros/${sede.id_sedes}/almacenes`)}
                                    sx={{ 
                                        justifyContent: 'space-between',
                                        py: 0.5,
                                        fontWeight: 700,
                                        '&:hover': { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05) }
                                    }}
                                >
                                    Gestionar almacenes
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                ))}
                </Grid>
            </Box>

            <SedeFormDialog
                open={formDialog.open}
                sede={formDialog.sede}
                empresaId={empresaId}
                onClose={() => setFormDialog({ open: false })}
            />

            {/* Custom Delete Confirmation Modal */}
            <Dialog open={openDeleteConfirm} onClose={handleCloseDeleteConfirm}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Está seguro de eliminar este centro? Esta acción no se puede deshacer y fallará si el centro tiene almacenes o equipos asociados.</Typography>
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

export default SedesListPage;
