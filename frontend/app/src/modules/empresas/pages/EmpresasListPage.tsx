import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import BusinessIcon from '@mui/icons-material/Business';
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
import { getEmpresas, deleteEmpresa } from '../../../services/empresasService';
import type { Empresa } from '../../../services/empresasService';
import EmpresaFormDialog from '../components/EmpresaFormDialog';

const EmpresasListPage = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [formDialog, setFormDialog] = useState<{ open: boolean; empresa?: Empresa }>({ open: false });
    const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
    const [idToDelete, setIdToDelete] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const { data, isLoading, isError } = useQuery<Empresa[]>({
        queryKey: ['empresas'],
        queryFn: getEmpresas,
    });

    const deleteMutation = useMutation({
        mutationFn: deleteEmpresa,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['empresas'] });
            setSuccessMsg('Empresa eliminada exitosamente');
        },
        onError: (error: any) => {
            console.error('Error al eliminar empresa:', error);
            setErrorMsg(error.message || 'Error al eliminar la empresa. Por favor, intente nuevamente.');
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
                Ocurrió un error al cargar las empresas.
            </Typography>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4">
                    Empresas
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setFormDialog({ open: true })}
                >
                    Nueva Empresa
                </Button>
            </Box>

            <Grid container spacing={3}>
                {data?.map((empresa) => (
                    <Grid size={{ xs: 12 }} key={empresa.id}>
                        <Card
                            variant="outlined"
                            sx={{
                                height: '100%',
                                width: '100%',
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
                                    <BusinessIcon sx={{ mr: 1.5, mt: 0.5, color: 'primary.main' }} />
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="start">
                                            <Box>
                                                <Typography variant="h6" gutterBottom sx={{ mb: 1 }}>
                                                    {empresa.nombre}
                                                </Typography>
                                                <Chip
                                                    label={empresa.activo ? 'Activa' : 'Inactiva'}
                                                    color={empresa.activo ? 'success' : 'default'}
                                                    size="small"
                                                />
                                            </Box>
                                            <Box display="flex" gap={0.5}>
                                                <Tooltip title="Editar">
                                                    <IconButton
                                                        size="small"
                                                        color="primary"
                                                        onClick={() => setFormDialog({ open: true, empresa })}
                                                    >
                                                        <EditIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Eliminar">
                                                    <IconButton
                                                        size="small"
                                                        color="error"
                                                        onClick={() => handleDelete(empresa.id)}
                                                    >
                                                        <DeleteIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                    <strong>Código:</strong> {empresa.identificador ?? '-'}
                                </Typography>
                                {empresa.nit && (
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                        <strong>R.I.F:</strong> {empresa.nit}
                                    </Typography>
                                )}
                            </CardContent>
                            <CardActions sx={{ p: 2, pt: 0 }}>
                                <Button
                                    size="medium"
                                    variant="contained"
                                    endIcon={<ArrowForwardIcon />}
                                    fullWidth
                                    onClick={() => navigate(`/empresas/${empresa.id}/centros`)}
                                >
                                    Ver centros
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <EmpresaFormDialog
                open={formDialog.open}
                empresa={formDialog.empresa}
                onClose={() => setFormDialog({ open: false })}
            />

            {/* Custom Delete Confirmation Modal */}
            <Dialog open={openDeleteConfirm} onClose={handleCloseDeleteConfirm}>
                <DialogTitle>Confirmar eliminación</DialogTitle>
                <DialogContent>
                    <Typography>¿Está seguro de eliminar esta empresa? Esta acción no se puede deshacer y fallará si la empresa tiene sedes asociadas.</Typography>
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

export default EmpresasListPage;
