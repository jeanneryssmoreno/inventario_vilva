import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { useNavigate, useLocation } from 'react-router-dom';
import { alpha, useTheme } from '@mui/material/styles';
import DynamicBreadcrumbs from './DynamicBreadcrumbs';

const drawerWidth = 240;

const TopBar = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    // No mostrar flecha en la página principal (Empresas)
    const showBack = location.pathname !== '/empresas' && location.pathname !== '/';

    return (
        <AppBar
            position="fixed"
            sx={{
                width: { sm: `calc(100% - ${drawerWidth}px)` },
                ml: { sm: `${drawerWidth}px` },
                backgroundColor: alpha(theme.palette.background.default, 0.8),
                backdropFilter: 'blur(10px)',
                boxShadow: 'none',
                borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                color: theme.palette.text.primary,
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 64, sm: 70 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {showBack && (
                        <IconButton 
                            onClick={() => navigate(-1)} 
                            size="small"
                            sx={{ 
                                mr: 1, 
                                bgcolor: alpha(theme.palette.primary.main, 0.05),
                                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1) }
                            }}
                        >
                            <ArrowBackIosNewIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                    )}
                    <Box>
                        <DynamicBreadcrumbs />
                        <Typography variant="h6" sx={{ fontWeight: 800, mt: -0.5, letterSpacing: '-0.5px' }}>
                            Inventario VILVA
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    {/* Futuros componentes como Perfil, Notificaciones */}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default TopBar;
