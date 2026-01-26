import { Router } from 'express';
import {
    getAllTiposEquipos,
    getTipoEquipoById,
    createTipoEquipo,
    updateTipoEquipo,
    deleteTipoEquipo,
} from '../controllers/tiposEquiposController.js';

const router = Router();

router.get('/tipos-equipos', getAllTiposEquipos);
router.get('/tipos-equipos/:id', getTipoEquipoById);
router.post('/tipos-equipos', createTipoEquipo);
router.put('/tipos-equipos/:id', updateTipoEquipo);
router.delete('/tipos-equipos/:id', deleteTipoEquipo);

export default router;
