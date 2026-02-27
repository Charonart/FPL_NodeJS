/**
 * Category Service - API calls cho Categories
 */

import { apiClient } from './ApiClient.js';
import type { Category } from '../models/Category.js';

export const CategoryService = {
  /**
   * Get all categories
   */
  async getAll(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>('/categories');
    return response.data;
  },

  /**
   * Get categories shown on homepage
   */
  async getHomeCategories(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>('/categories', {
      home_only: true,
    });
    return response.data;
  },

  /**
   * Get category by slug
   */
  async getBySlug(slug: string): Promise<Category> {
    const response = await apiClient.get<Category>(`/categories/${slug}`);
    return response.data;
  },
};

export default CategoryService;
