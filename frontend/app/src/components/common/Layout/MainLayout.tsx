import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import TopBar from './TopBar';
import Sidebar from './Sidebar';

const drawerWidth = 240;

const MainLayout = () => {
    const location = useLocation();
    
    // Desactivar scroll global solo en la página de empresas si el usuario lo solicita explícitamente.
    // Aunque el MainLayout ya maneja scroll interno, obligaremos a que la página de empresas no lo tenga.
    const isEmpresasPage = location.pathname === '/empresas' || location.pathname === '/';

    return (
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
            <CssBaseline />
            <TopBar />
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    backgroundColor: 'background.default',
                }}
            >
                <Toolbar sx={{ minHeight: { xs: 64, sm: 70 } }} /> {/* Sync with TopBar height */}
                <Box sx={{ 
                    flexGrow: 1, 
                    overflowY: isEmpresasPage ? 'hidden' : 'auto', 
                    p: { xs: 2, md: 3 },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center' // Centrado horizontal global
                }}>
                    <Container 
                        maxWidth="xl" 
                        sx={{ 
                            pb: isEmpresasPage ? 2 : 10,
                            flexGrow: isEmpresasPage ? 1 : 0,
                            display: 'flex',
                            flexDirection: 'column',
                            width: '100%'
                        }}
                    >
                        <Outlet />
                    </Container>
                </Box>
            </Box>
        </Box>
    );
};

export default MainLayout;
