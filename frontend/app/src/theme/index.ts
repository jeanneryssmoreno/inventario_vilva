import { createTheme, alpha } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#4776E6', // Un azul suave pero vibrante
            light: '#8EAAFB',
            dark: '#2E5BCC',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#8E9AAF', // Gris azulado suave
            light: '#CBCFD9',
            dark: '#5B687D',
        },
        background: {
            default: '#F4F7FE', // Fondo muy suave
            paper: '#ffffff',
        },
        text: {
            primary: '#1B254B', // Azul marino muy oscuro
            secondary: '#A3AED0', // Gris suave para detalles
        },
        success: {
            main: '#05CD99',
            light: '#E6F9F0',
        },
        error: {
            main: '#EE5D50',
            light: '#FEEFEE',
        },
    },
    shape: {
        borderRadius: 12,
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h4: {
            fontWeight: 700,
            color: '#1B254B',
        },
        h6: {
            fontWeight: 600,
            color: '#1B254B',
        },
        subtitle1: {
            color: '#A3AED0',
            fontWeight: 500,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '10px',
                    padding: '8px 20px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0px 4px 12px rgba(71, 118, 230, 0.2)',
                    },
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #2E5BCC 0%, #7641D3 100%)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '20px',
                    border: 'none',
                    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.03)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0px 15px 40px rgba(0, 0, 0, 0.06)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    borderRadius: '20px',
                    padding: '8px',
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined',
            },
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        backgroundColor: '#F4F7FE',
                        '& fieldset': {
                            borderColor: 'transparent',
                        },
                        '&:hover fieldset': {
                            borderColor: alpha('#4776E6', 0.2),
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#4776E6',
                        },
                    },
                },
            },
        },
    },
});

export default theme;
