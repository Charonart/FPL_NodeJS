/**
 * Banner Service - API calls cho Banners
 */

import { apiClient } from './ApiClient.js';
import type { Banner } from '../models/Banner.js';

export const BannerService = {
  /**
   * Get all active banners
   */
  async getAll(): Promise<Banner[]> {
    const response = await apiClient.get<Banner[]>('/banners');
    return response.data;
  },

  /**
   * Get banners by position
   */
  async getByPosition(position: string): Promise<Banner[]> {
    const response = await apiClient.get<Banner[]>('/banners', {
      position,
    });
    return response.data;
  },

  /**
   * Get hero banners (main slider)
   */
  async getHeroBanners(): Promise<Banner[]> {
    return this.getByPosition('hero');
  },
};

export default BannerService;
