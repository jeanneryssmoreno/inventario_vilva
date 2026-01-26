import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

interface ErrorAlertProps {
    error: string | Error;
    title?: string;
    onClose?: () => void;
}

/**
 * Componente de alerta de error reutilizable
 */
const ErrorAlert = ({ error, title = 'Error', onClose }: ErrorAlertProps) => {
    const errorMessage = typeof error === 'string' ? error : error.message;

    return (
        <Alert severity="error" onClose={onClose} sx={{ mb: 2 }}>
            <AlertTitle>{title}</AlertTitle>
            {errorMessage}
        </Alert>
    );
};

export default ErrorAlert;
