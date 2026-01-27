import { Link as RouterLink, useLocation } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BusinessIcon from '@mui/icons-material/Business';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useTheme, alpha } from '@mui/material/styles';

const drawerWidth = 240;

const Sidebar = () => {
    const theme = useTheme();
    const location = useLocation();

    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
        { text: 'Empresas', icon: <BusinessIcon />, path: '/empresas' },
    ];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { 
                    width: drawerWidth, 
                    boxSizing: 'border-box',
                    borderRight: `1px solid ${alpha(theme.palette.divider, 0.05)}`,
                    backgroundColor: theme.palette.background.default,
                },
            }}
        >
            <Box sx={{ p: 3, mb: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: theme.palette.primary.main, letterSpacing: '-0.5px' }}>
                    VILVA
                </Typography>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontWeight: 600 }}>
                    SISTEMA DE INVENTARIO
                </Typography>
            </Box>
            
            <List sx={{ px: 2 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    
                    return (
                        <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton 
                                component={RouterLink} 
                                to={item.path}
                                sx={{
                                    borderRadius: '12px',
                                    backgroundColor: isActive ? theme.palette.background.paper : 'transparent',
                                    boxShadow: isActive ? '0px 4px 12px rgba(0, 0, 0, 0.05)' : 'none',
                                    color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                                    '&:hover': {
                                        backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                        color: theme.palette.primary.main,
                                    },
                                    '& .MuiListItemIcon-root': {
                                        color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                                    }
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText 
                                    primary={item.text} 
                                    primaryTypographyProps={{ 
                                        fontWeight: isActive ? 700 : 500,
                                        fontSize: '0.9rem'
                                    }} 
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Drawer>
    );
};

export default Sidebar;
