import { Request, Response } from 'express';
import { CategoryModel } from '../models/CategoryModel';
import { successResponse, errorResponse } from '../utils/helpers';

/**
 * CategoryController - Handles category-related API requests
 */
export class CategoryController {
  /**
   * GET /api/v1/categories
   * Get all categories
   * Query params: home_only (boolean)
   */
  static async getCategories(req: Request, res: Response): Promise<void> {
    try {
      const showOnHomeOnly = req.query.home_only === 'true';
      const categories = await CategoryModel.findAll(showOnHomeOnly);
      
      successResponse(res, categories, 'Lấy danh sách danh mục thành công');
    } catch (error) {
      console.error('Error fetching categories:', error);
      errorResponse(res, 'Failed to fetch categories', 500);
    }
  }

  /**
   * GET /api/v1/categories/:slug
   * Get category by slug
   */
  static async getCategoryBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const category = await CategoryModel.findBySlug(slug);

      if (!category) {
        errorResponse(res, 'Category not found', 404);
        return;
      }

      successResponse(res, category);
    } catch (error) {
      console.error('Error fetching category:', error);
      errorResponse(res, 'Failed to fetch category', 500);
    }
  }
}
