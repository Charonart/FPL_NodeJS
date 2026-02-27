import { Router } from 'express';
import { CategoryController } from '../controllers/CategoryController';

const router = Router();

// GET /api/v1/categories - Get all categories
router.get('/', CategoryController.getCategories);

// GET /api/v1/categories/:slug - Get category by slug
router.get('/:slug', CategoryController.getCategoryBySlug);

export default router;
