import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import equipoRoutes from './routes/equiposRoutes.js';
import empleadosRoutes from './routes/empleadosRoutes.js';
import marcasRoutes from './routes/marcasRoutes.js';
import sedesRoutes from './routes/sedesRoutes.js';
import tiposEquiposRoutes from './routes/tiposEquiposRoutes.js';
import empresasRoutes from './routes/empresasRoutes.js';
import almacenesRoutes from './routes/almacenesRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para serializar BigInt como string en JSON
(BigInt.prototype as any).toJSON = function () {
    return this.toString();
};

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API de Inventario funcionando correctamente' });
});

// Rutas de la API
app.use('/api', equipoRoutes);
app.use('/api', empleadosRoutes);
app.use('/api', marcasRoutes);
app.use('/api', sedesRoutes);
app.use('/api', tiposEquiposRoutes);
app.use('/api', empresasRoutes);
app.use('/api', almacenesRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});