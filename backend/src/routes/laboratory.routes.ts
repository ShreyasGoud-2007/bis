import { Router } from 'express';
import * as ctrl from '../controllers/laboratory.controller';

const router = Router();

router.get('/search', ctrl.searchLaboratories);
router.get('/', ctrl.listLaboratories);
router.get('/:id', ctrl.getLaboratory);

export default router;
