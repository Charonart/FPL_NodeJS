import { Router } from 'express';
import { SearchController } from '../controllers/SearchController';

const router = Router();

// GET /api/v1/search/trending - Get trending keywords
router.get('/trending', SearchController.getTrending);

// POST /api/v1/search/log - Log a search query
router.post('/log', SearchController.logSearch);

export default router;
