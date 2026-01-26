import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

const TopBar = () => {
    return (
        <AppBar position="fixed">
            <Toolbar>
                <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                    <Typography variant="h6" component="div">
                        Control de Inventario VILVA
                    </Typography>
                    <Breadcrumbs aria-label="breadcrumb" sx={{ color: 'inherit' }}>
                        <Link color="inherit" underline="hover" href="/empresas">
                            Empresas
                        </Link>
                    </Breadcrumbs>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default TopBar;
