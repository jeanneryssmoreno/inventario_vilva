import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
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
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getSedes, getSedesByEmpresa } from '../../../services/sedesService';
import type { Sede } from '../../../services/sedesService';
import SedeFormDialog from '../components/SedeFormDialog';

const SedesListPage = () => {
    const navigate = useNavigate();
    const { empresaId } = useParams();
    const [formDialog, setFormDialog] = useState<{ open: boolean; sede?: Sede }>({ open: false });

    const { data, isLoading, isError } = useQuery<Sede[]>({
        queryKey: ['sedes', empresaId],
        queryFn: () => empresaId ? getSedesByEmpresa(empresaId) : getSedes(),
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
                Ocurrió un error al cargar las sedes.
            </Typography>
        );
    }

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box display="flex" alignItems="center" gap={2}>
                    {empresaId && (
                        <IconButton onClick={() => navigate('/empresas')}>
                            <ArrowBackIcon />
                        </IconButton>
                    )}
                    <Typography variant="h4">
                        {empresaId ? 'Centros de la Empresa' : 'Centros'}
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setFormDialog({ open: true })}
                >
                    Nuevo Centro
                </Button>
            </Box>

            <Grid container spacing={3}>
                {data?.map((sede) => (
                    <Grid size={{ xs: 12, md: 6 }} key={sede.id_sedes}>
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
                                    <LocationOnIcon sx={{ mr: 1.5, mt: 0.5, color: 'primary.main' }} />
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="start">
                                            <Box>
                                                <Typography variant="h6" gutterBottom sx={{ mb: 1 }}>
                                                    {sede.nombre}
                                                </Typography>
                                                <Chip
                                                    label={sede.activo ? 'Activo' : 'Inactivo'}
                                                    color={sede.activo ? 'success' : 'default'}
                                                    size="small"
                                                />
                                            </Box>
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => setFormDialog({ open: true, sede })}
                                            >
                                                <EditIcon />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                    <strong>Código:</strong> {sede.codigo_sede ?? '-'}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                    <strong>Código Empresa:</strong> {sede.codigo_empresa ?? '-'}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                    <strong>Departamento:</strong> {sede.departamento ?? '-'}
                                </Typography>
                                {sede.direccion && (
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Dirección:</strong> {sede.direccion}
                                    </Typography>
                                )}
                            </CardContent>
                            <CardActions sx={{ p: 2, pt: 0 }}>
                                <Button
                                    size="medium"
                                    variant="contained"
                                    endIcon={<ArrowForwardIcon />}
                                    fullWidth
                                    onClick={() => navigate(`/empresas/${empresaId || sede.empresa_id}/centros/${sede.id_sedes}/almacenes`)}
                                >
                                    Ver almacenes
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <SedeFormDialog
                open={formDialog.open}
                sede={formDialog.sede}
                empresaId={empresaId}
                onClose={() => setFormDialog({ open: false })}
            />
        </Box>
    );
};

export default SedesListPage;
