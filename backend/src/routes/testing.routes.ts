import { Router } from 'express';
import * as ctrl from '../controllers/testing.controller';

const router = Router();

router.get('/', ctrl.listTesting);
router.get('/:id', ctrl.getTesting);

export default router;
