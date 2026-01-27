import './App.css';
import AppRoutes from './routes';
import { SnackbarProvider } from './components/common';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';

const App = () => {
    return (
        <ThemeProvider theme={theme}>
            <SnackbarProvider>
                <AppRoutes />
            </SnackbarProvider>
        </ThemeProvider>
    );
};

export default App;
