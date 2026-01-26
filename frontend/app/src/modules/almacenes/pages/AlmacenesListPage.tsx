import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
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
import { getAlmacenes, getAlmacenesBySede } from '../../../services/almacenesService';
import type { Almacen } from '../../../services/almacenesService';
import AlmacenFormDialog from '../components/AlmacenFormDialog';

const AlmacenesListPage = () => {
    const { empresaId, sedeId } = useParams();
    const navigate = useNavigate();
    const [formDialog, setFormDialog] = useState<{ open: boolean; almacen?: Almacen }>({ open: false });

    // Si estamos en contexto de sede, cargar solo almacenes de esa sede
    // Si no, cargar todos (futuro: o redireccionar)
    const { data, isLoading, isError } = useQuery<Almacen[]>({
        queryKey: ['almacenes', sedeId],
        queryFn: () => sedeId ? getAlmacenesBySede(sedeId) : getAlmacenes(),
        enabled: !!sedeId || !empresaId, // Cargar solo si hay sede o no estamos en ruta anidada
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
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => setFormDialog({ open: true, almacen })}
                                            >
                                                <EditIcon />
                                            </IconButton>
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
        </Box>
    );
};

export default AlmacenesListPage;
