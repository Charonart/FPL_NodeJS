import { Router } from 'express';
import { BrandController } from '../controllers/BrandController';

const router = Router();

// GET /api/v1/brands - Get all brands
router.get('/', BrandController.getBrands);

// GET /api/v1/brands/:slug - Get brand by slug
router.get('/:slug', BrandController.getBrandBySlug);

export default router;
