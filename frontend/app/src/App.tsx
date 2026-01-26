import './App.css';
import AppRoutes from './routes';
import { SnackbarProvider } from './components/common';

const App = () => {
  return (
    <SnackbarProvider>
      <AppRoutes />
    </SnackbarProvider>
  );
};

export default App;
