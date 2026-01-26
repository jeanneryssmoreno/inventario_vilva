import { Router } from 'express';
import {
    getAllMarcas,
    getMarcaById,
    createMarca,
    updateMarca,
    deleteMarca,
} from '../controllers/marcasController.js';

const router = Router();

router.get('/marcas', getAllMarcas);
router.get('/marcas/:id', getMarcaById);
router.post('/marcas', createMarca);
router.put('/marcas/:id', updateMarca);
router.delete('/marcas/:id', deleteMarca);

export default router;
