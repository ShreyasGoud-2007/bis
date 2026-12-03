import { Router } from 'express';
import * as ctrl from '../controllers/standard.controller';

const router = Router();

router.get('/search', ctrl.searchStandards);
router.get('/', ctrl.listStandards);
router.get('/:id', ctrl.getStandard);

export default router;
