import { Router } from 'express';
import * as ctrl from '../controllers/product.controller';

const router = Router();

router.get('/categories', ctrl.listCategories);
router.get('/search', ctrl.searchProducts);
router.get('/', ctrl.listProducts);
router.get('/:id', ctrl.getProduct);

export default router;
