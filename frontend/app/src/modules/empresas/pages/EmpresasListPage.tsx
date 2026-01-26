import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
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
import { getEmpresas } from '../../../services/empresasService';
import type { Empresa } from '../../../services/empresasService';
import EmpresaFormDialog from '../components/EmpresaFormDialog';

const EmpresasListPage = () => {
    const navigate = useNavigate();
    const [formDialog, setFormDialog] = useState<{ open: boolean; empresa?: Empresa }>({ open: false });

    const { data, isLoading, isError } = useQuery<Empresa[]>({
        queryKey: ['empresas'],
        queryFn: getEmpresas,
    });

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
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => setFormDialog({ open: true, empresa })}
                                            >
                                                <EditIcon />
                                            </IconButton>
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
        </Box>
    );
};

export default EmpresasListPage;
