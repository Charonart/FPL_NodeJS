import { Request, Response } from 'express';
import { BannerModel } from '../models/BannerModel';
import { successResponse, errorResponse } from '../utils/helpers';

/**
 * BannerController - Handles banner/CMS-related API requests
 */
export class BannerController {
  /**
   * GET /api/v1/banners
   * Get banners
   * Query params: position (e.g., 'home_top', 'home_middle')
   */
  static async getBanners(req: Request, res: Response): Promise<void> {
    try {
      const position = req.query.position as string;
      
      let banners;
      if (position) {
        banners = await BannerModel.findByPosition(position);
      } else {
        banners = await BannerModel.findAll();
      }
      
      successResponse(res, banners, 'Lấy danh sách banner thành công');
    } catch (error) {
      console.error('Error fetching banners:', error);
      errorResponse(res, 'Failed to fetch banners', 500);
    }
  }

  /**
   * GET /api/v1/banners/:id
   * Get banner by ID
   */
  static async getBannerById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const banner = await BannerModel.findById(id);

      if (!banner) {
        errorResponse(res, 'Banner not found', 404);
        return;
      }

      successResponse(res, banner);
    } catch (error) {
      console.error('Error fetching banner:', error);
      errorResponse(res, 'Failed to fetch banner', 500);
    }
  }
}
