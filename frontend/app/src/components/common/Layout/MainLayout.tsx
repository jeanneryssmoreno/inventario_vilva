import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import TopBar from './TopBar';
import Sidebar from './Sidebar';

const drawerWidth = 240;

const MainLayout = () => {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
            <CssBaseline />
            <TopBar />
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: { xs: 2, md: 3 },
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    mt: { xs: 10, sm: 12 }, // Espacio para el TopBar con Glassmorphism
                }}
            >
                <Container maxWidth="xl">
                    <Outlet />
                </Container>
            </Box>
        </Box>
    );
};

export default MainLayout;
