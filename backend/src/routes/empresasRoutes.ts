import { Router } from 'express';
import {
    getAllEmpresas,
    getEmpresaById,
    createEmpresa,
    updateEmpresa,
    deleteEmpresa,
} from '../controllers/empresasController.js';

const router = Router();

router.get('/empresas', getAllEmpresas);
router.get('/empresas/:id', getEmpresaById);
router.post('/empresas', createEmpresa);
router.put('/empresas/:id', updateEmpresa);
router.delete('/empresas/:id', deleteEmpresa);

export default router;
