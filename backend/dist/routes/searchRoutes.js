"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SearchController_1 = require("../controllers/SearchController");
const router = (0, express_1.Router)();
// GET /api/v1/search/trending - Get trending keywords
router.get('/trending', SearchController_1.SearchController.getTrending);
// POST /api/v1/search/log - Log a search query
router.post('/log', SearchController_1.SearchController.logSearch);
exports.default = router;
//# sourceMappingURL=searchRoutes.js.map