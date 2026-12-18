import { Request, Response, NextFunction } from 'express';
import { FirestoreService } from '../services/firestore.service';
import { ApiResponse } from '../utils/apiResponse';

export class SiteController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string || '50', 10);
      const sites = await FirestoreService.getAllSites(limit);
      return ApiResponse.success(res, sites, 'Lấy danh sách địa điểm di tích thành công');
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const site = await FirestoreService.getSiteById(id);
      if (!site) {
        return ApiResponse.error(res, 'Không tìm thấy di tích', 404);
      }
      return ApiResponse.success(res, site, 'Lấy thông tin di tích thành công');
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const created = await FirestoreService.createSite(req.body);
      return ApiResponse.success(res, created, 'Thêm mới di tích thành công', 201);
    } catch (error) {
      next(error);
    }
  }

  static async addReview(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const { author, rating, comment } = req.body || {};
      const cleanComment = String(comment || '').trim();
      if (!cleanComment) {
        return ApiResponse.error(res, 'Vui lòng nhập nội dung đánh giá', 400);
      }

      const numRating = Math.min(5, Math.max(1, Number(rating) || 5));
      const newReview = {
        id: `rev-${Date.now()}`,
        author: String(author || '').trim() || 'Khách tham quan',
        date: new Date().toISOString().slice(0, 10),
        rating: numRating,
        label: numRating >= 4.5 ? 'Hài lòng' : 'Tốt',
        comment: cleanComment,
      };

      const result = await FirestoreService.addSiteReview(id, newReview);
      if (!result) {
        return ApiResponse.error(res, 'Không tìm thấy di tích để lưu đánh giá', 404);
      }
      return ApiResponse.success(res, result, 'Đã lưu đánh giá lên Cloud Firestore', 201);
    } catch (error) {
      next(error);
    }
  }

  static async getFestivals(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt((req.query.limit as string) || '30', 10);
      const festivals = await FirestoreService.getAllFestivals(limit);
      return ApiResponse.success(res, festivals, 'Lấy danh sách lễ hội thành công');
    } catch (error) {
      next(error);
    }
  }
}
