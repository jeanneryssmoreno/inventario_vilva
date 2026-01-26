import { Router } from 'express';
import {
    getAllAlmacenes,
    getAlmacenById,
    createAlmacen,
    updateAlmacen,
    deleteAlmacen,
} from '../controllers/almacenesController.js';

const router = Router();

router.get('/almacenes', getAllAlmacenes);
router.get('/almacenes/:id', getAlmacenById);
router.post('/almacenes', createAlmacen);
router.put('/almacenes/:id', updateAlmacen);
router.delete('/almacenes/:id', deleteAlmacen);

export default router;
