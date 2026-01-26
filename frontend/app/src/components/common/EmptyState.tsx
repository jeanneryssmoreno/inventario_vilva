import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
    message?: string;
    icon?: React.ReactNode;
}

/**
 * Componente para mostrar estado vacío (sin datos)
 */
const EmptyState = ({ 
    message = 'No hay datos para mostrar', 
    icon 
}: EmptyStateProps) => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            minHeight="200px"
            gap={2}
            py={4}
        >
            {icon || <InboxIcon sx={{ fontSize: 64, color: 'text.disabled' }} />}
            <Typography variant="body1" color="text.secondary">
                {message}
            </Typography>
        </Box>
    );
};

export default EmptyState;
