import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';
import DynamicBreadcrumbs from './DynamicBreadcrumbs';

const drawerWidth = 240;

const TopBar = () => {
    const theme = useTheme();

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
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                <Box>
                    <DynamicBreadcrumbs />
                    <Typography variant="h6" sx={{ fontWeight: 700, mt: -0.5 }}>
                        Inventario VILVA
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    {/* Futuros componentes como Perfil, Notificaciones */}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default TopBar;
