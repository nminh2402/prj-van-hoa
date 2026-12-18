import { API_BASE_URL } from './client';
import {
  AiInferenceResponse,
  AiPlaceSearchResult,
  RefineRecommendationRequest,
  RefineRecommendationResponse,
  TravelRecommendationRequest,
  TravelRecommendationResponse,
} from '@prj-van-hoa/shared';
import {
  generateOfflineRecommendations,
  refineOfflineRecommendation,
  searchOfflinePlace,
} from '../data/recommendationFallback';

export const aiApi = {
  detectArtifact: async (imageUri: string): Promise<AiInferenceResponse> => {
    const formData = new FormData();
    const filename = imageUri.split('/').pop() || 'photo.jpg';

    // @ts-ignore: React Native FormData file format
    formData.append('file', {
      uri: imageUri,
      name: filename,
      type: 'image/jpeg',
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      // Dùng fetch thay vì axios và không set cứng Content-Type để Android tự sinh boundary multipart chuẩn
      const response = await fetch(`${API_BASE_URL}/ai/detect`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || `HTTP ${response.status}`);
      }
      return data;
    } finally {
      clearTimeout(timeoutId);
    }
  },

  getRecommendations: async (
    payload: TravelRecommendationRequest
  ): Promise<TravelRecommendationResponse> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/recommend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const json = await response.json();
      if (!response.ok || !json?.data) {
        throw new Error(json?.message || `HTTP ${response.status}`);
      }
      return json.data as TravelRecommendationResponse;
    } catch (error) {
      console.log('[aiApi.getRecommendations] Chuyển sang bộ gợi ý cục bộ:', error);
      return generateOfflineRecommendations(payload);
    } finally {
      clearTimeout(timeoutId);
    }
  },

  refineRecommendation: async (
    payload: RefineRecommendationRequest
  ): Promise<RefineRecommendationResponse> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/recommend/refine`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const json = await response.json();
      if (!response.ok || !json?.data) {
        throw new Error(json?.message || `HTTP ${response.status}`);
      }
      return json.data as RefineRecommendationResponse;
    } catch (error) {
      console.log('[aiApi.refineRecommendation] Chuyển sang bộ chỉnh sửa cục bộ:', error);
      return refineOfflineRecommendation(payload);
    } finally {
      clearTimeout(timeoutId);
    }
  },

  searchPlace: async (query: string): Promise<AiPlaceSearchResult> => {
    const cleanQuery = query.trim();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/place-search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ query: cleanQuery }),
        signal: controller.signal,
      });

      const json = await response.json();
      if (!response.ok || !json?.data) {
        throw new Error(json?.message || `HTTP ${response.status}`);
      }
      return json.data as AiPlaceSearchResult;
    } catch (error) {
      console.log('[aiApi.searchPlace] Chuyển sang bộ tra cứu cục bộ:', error);
      return searchOfflinePlace(cleanQuery);
    } finally {
      clearTimeout(timeoutId);
    }
  },

  askAboutPlace: async (
    question: string,
    siteName: string,
    siteContext: string
  ): Promise<string> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`${API_BASE_URL}/ai/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ question, siteName, siteContext }),
        signal: controller.signal,
      });

      const json = await response.json();
      if (!response.ok || !json?.data?.answer) {
        throw new Error(json?.message || `HTTP ${response.status}`);
      }
      return String(json.data.answer);
    } catch {
      return `Hiện chưa kết nối được với trợ lý AI trên server để trả lời chi tiết câu hỏi "${question}" về ${siteName}. Hãy đảm bảo Backend Server đang chạy và có kết nối mạng nhé!`;
    } finally {
      clearTimeout(timeoutId);
    }
  },
};
