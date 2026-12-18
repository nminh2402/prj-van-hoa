import { apiClient } from './client';
import { HeritageSite, SiteReview, ApiResponse } from '@prj-van-hoa/shared';
import { FestivalItem } from '../navigation/types';

export const siteApi = {
  getAll: (limit: number = 50): Promise<ApiResponse<HeritageSite[]>> => {
    return apiClient.get('/sites', { params: { limit } });
  },

  getById: (id: string): Promise<ApiResponse<HeritageSite>> => {
    return apiClient.get(`/sites/${id}`);
  },

  getFestivals: (limit: number = 30): Promise<ApiResponse<FestivalItem[]>> => {
    return apiClient.get('/sites/festivals', { params: { limit } });
  },

  addReview: (
    siteId: string,
    payload: { author: string; rating: number; comment: string }
  ): Promise<
    ApiResponse<{
      review: SiteReview;
      reviews: SiteReview[];
      reviewCount: number;
    }>
  > => {
    return apiClient.post(`/sites/${siteId}/reviews`, payload);
  },
};
