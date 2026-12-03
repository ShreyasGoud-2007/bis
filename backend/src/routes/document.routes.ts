import { Router } from 'express';
import * as ctrl from '../controllers/document.controller';

const router = Router();

router.get('/', ctrl.listDocuments);
router.get('/:id', ctrl.getDocument);

export default router;
