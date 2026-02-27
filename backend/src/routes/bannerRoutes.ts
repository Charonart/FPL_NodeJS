import { Router } from 'express';
import { BannerController } from '../controllers/BannerController';

const router = Router();

// GET /api/v1/banners - Get banners (optionally by position)
router.get('/', BannerController.getBanners);

// GET /api/v1/banners/:id - Get banner by ID
router.get('/:id', BannerController.getBannerById);

export default router;
