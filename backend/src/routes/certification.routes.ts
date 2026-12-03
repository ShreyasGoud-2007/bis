import { Router } from 'express';
import * as ctrl from '../controllers/certification.controller';

const router = Router();

router.get('/', ctrl.listCertifications);
router.get('/:id', ctrl.getCertification);

export default router;
