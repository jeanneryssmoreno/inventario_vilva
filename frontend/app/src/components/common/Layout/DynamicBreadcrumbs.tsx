import { useLocation, Link as RouterLink } from 'react-router-dom';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const breadcrumbNameMap: { [key: string]: string } = {
    '/empresas': 'Empresas',
    '/centros': 'Centros',
    '/almacenes': 'Almacenes',
    '/equipos': 'Equipos',
};

const DynamicBreadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <Breadcrumbs
            aria-label="breadcrumb"
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{ mt: 0.5, mb: 0.5 }}
        >
            <Link
                component={RouterLink}
                underline="hover"
                color="inherit"
                to="/"
                sx={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}
            >
                Inicio
            </Link>
            {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                // Intentar mapear el nombre, si es un ID complejo, mostrar un indicador genérico o el valor corto
                const isId = value.length > 15 || !isNaN(Number(value));
                const displayName = breadcrumbNameMap[to] || (isId ? '...' : value.charAt(0).toUpperCase() + value.slice(1));

                return last ? (
                    <Typography
                        key={to}
                        color="text.primary"
                        sx={{ fontSize: '0.875rem', fontWeight: 600 }}
                    >
                        {displayName}
                    </Typography>
                ) : (
                    <Link
                        component={RouterLink}
                        underline="hover"
                        color="inherit"
                        to={to}
                        key={to}
                        sx={{ fontSize: '0.875rem' }}
                    >
                        {displayName}
                    </Link>
                );
            })}
        </Breadcrumbs>
    );
};

export default DynamicBreadcrumbs;
