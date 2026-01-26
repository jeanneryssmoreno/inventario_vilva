import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/common/Layout/MainLayout';
import EmpresasListPage from '../modules/empresas/pages/EmpresasListPage';
import SedesListPage from '../modules/sedes/pages/SedesListPage';
import AlmacenesListPage from '../modules/almacenes/pages/AlmacenesListPage';
import EquiposListPage from '../modules/equipos/pages/EquiposListPage';
import EquipoFormPage from '../modules/equipos/pages/EquipoFormPage';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Navigate to="/empresas" replace />} />
                <Route path="empresas" element={<EmpresasListPage />} />
                <Route path="empresas/:empresaId/centros" element={<SedesListPage />} />
                <Route
                    path="empresas/:empresaId/centros/:sedeId/almacenes"
                    element={<AlmacenesListPage />}
                />
                <Route
                    path="empresas/:empresaId/centros/:sedeId/almacenes/:almacenId/equipos"
                    element={<EquiposListPage />}
                />
                <Route
                    path="empresas/:empresaId/centros/:sedeId/almacenes/:almacenId/equipos/nuevo"
                    element={<EquipoFormPage />}
                />
                <Route
                    path="empresas/:empresaId/centros/:sedeId/almacenes/:almacenId/equipos/:equipoId/editar"
                    element={<EquipoFormPage />}
                />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
