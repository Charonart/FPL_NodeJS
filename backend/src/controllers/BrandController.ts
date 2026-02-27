import { Request, Response } from 'express';
import { BrandModel } from '../models/BrandModel';
import { successResponse, errorResponse } from '../utils/helpers';

/**
 * BrandController - Handles brand-related API requests
 */
export class BrandController {
  /**
   * GET /api/v1/brands
   * Get all brands
   * Query params: featured (boolean)
   */
  static async getBrands(req: Request, res: Response): Promise<void> {
    try {
      const featured = req.query.featured === 'true' ? true : undefined;
      const brands = await BrandModel.findAll(featured);
      
      successResponse(res, brands, 'Lấy danh sách thương hiệu thành công');
    } catch (error) {
      console.error('Error fetching brands:', error);
      errorResponse(res, 'Failed to fetch brands', 500);
    }
  }

  /**
   * GET /api/v1/brands/:slug
   * Get brand by slug
   */
  static async getBrandBySlug(req: Request, res: Response): Promise<void> {
    try {
      const { slug } = req.params;
      const brand = await BrandModel.findBySlug(slug);

      if (!brand) {
        errorResponse(res, 'Brand not found', 404);
        return;
      }

      successResponse(res, brand);
    } catch (error) {
      console.error('Error fetching brand:', error);
      errorResponse(res, 'Failed to fetch brand', 500);
    }
  }
}
