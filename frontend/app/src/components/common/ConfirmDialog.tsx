import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DeleteIcon from '@mui/icons-material/Delete';
import InfoIcon from '@mui/icons-material/Info';
import Box from '@mui/material/Box';

type ConfirmDialogVariant = 'delete' | 'warning' | 'info';

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    message: string;
    variant?: ConfirmDialogVariant;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void | Promise<void>;
    onCancel: () => void;
}

const variantConfig = {
    delete: {
        icon: DeleteIcon,
        color: 'error' as const,
        confirmText: 'Eliminar',
    },
    warning: {
        icon: WarningAmberIcon,
        color: 'warning' as const,
        confirmText: 'Continuar',
    },
    info: {
        icon: InfoIcon,
        color: 'primary' as const,
        confirmText: 'Aceptar',
    },
};

/**
 * Componente de diálogo de confirmación reutilizable
 * Usado para acciones destructivas o que requieren confirmación del usuario
 */
const ConfirmDialog = ({
    open,
    title,
    message,
    variant = 'info',
    confirmText,
    cancelText = 'Cancelar',
    onConfirm,
    onCancel,
}: ConfirmDialogProps) => {
    const [loading, setLoading] = useState(false);
    const config = variantConfig[variant];
    const Icon = config.icon;

    const handleConfirm = async () => {
        setLoading(true);
        try {
            await onConfirm();
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onCancel}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                <Box display="flex" alignItems="center" gap={1}>
                    <Icon color={config.color} />
                    {title}
                </Box>
            </DialogTitle>
            <DialogContent>
                <DialogContentText>{message}</DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onCancel} disabled={loading}>
                    {cancelText}
                </Button>
                <LoadingButton
                    onClick={handleConfirm}
                    loading={loading}
                    variant="contained"
                    color={config.color}
                >
                    {confirmText || config.confirmText}
                </LoadingButton>
            </DialogActions>
        </Dialog>
    );
};

export default ConfirmDialog;
