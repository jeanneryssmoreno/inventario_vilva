import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import TopBar from './TopBar';
import Sidebar from './Sidebar';

const drawerWidth = 240;

const MainLayout = () => {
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
                <Toolbar /> {/* Spacer for the fixed AppBar */}
                <Box sx={{ 
                    flexGrow: 1, 
                    overflowY: 'auto', 
                    p: { xs: 2, md: 3 },
                }}>
                    <Container maxWidth="xl" sx={{ pb: 10 }}> {/* Extra padding at bottom as requested */}
                        <Outlet />
                    </Container>
                </Box>
            </Box>
        </Box>
    );
};

export default MainLayout;
