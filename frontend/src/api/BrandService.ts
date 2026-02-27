/**
 * Brand Service - API calls cho Brands
 */

import { apiClient } from './ApiClient.js';
import type { Brand } from '../models/Brand.js';

export const BrandService = {
  /**
   * Get all brands
   */
  async getAll(): Promise<Brand[]> {
    const response = await apiClient.get<Brand[]>('/brands');
    return response.data;
  },

  /**
   * Get featured brands
   */
  async getFeatured(): Promise<Brand[]> {
    const response = await apiClient.get<Brand[]>('/brands', {
      featured: true,
    });
    return response.data;
  },

  /**
   * Get brand by slug
   */
  async getBySlug(slug: string): Promise<Brand> {
    const response = await apiClient.get<Brand>(`/brands/${slug}`);
    return response.data;
  },
};

export default BrandService;
