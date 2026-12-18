import { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { AiProxyService } from '../services/aiProxy.service';
import { RecommendationService } from '../services/recommendation.service';
import { ApiResponse } from '../utils/apiResponse';

export class AiController {
  /**
   * Tiếp nhận ảnh chụp từ mobile app và gửi sang YOLO service để nhận diện hiện vật
   */
  static async detect(req: Request, res: Response, next: NextFunction) {
    try {
      const file = req.file;
      if (!file) {
        return ApiResponse.error(res, 'Vui lòng đính kèm file ảnh (file)', 400);
      }

      const startTime = Date.now();
      const detections = await AiProxyService.detectArtifact(file.buffer, file.originalname);
      const inferenceTimeMs = Date.now() - startTime;

      return ApiResponse.success(
        res,
        {
          inferenceTimeMs,
          detections,
        },
        'Nhận diện hiện vật thành công'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Giải đáp chuyên sâu câu hỏi của du khách về di tích văn hóa
   */
  static async ask(req: Request, res: Response, next: NextFunction) {
    try {
      const { question, siteName, siteContext } = req.body || {};
      const cleanQuestion = String(question || '').trim();
      if (!cleanQuestion) {
        return ApiResponse.error(res, 'Vui lòng nhập câu hỏi', 400);
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return ApiResponse.error(res, 'Chưa cấu hình khóa API AI trên máy chủ', 500);
      }

      const prompt = [
        'Bạn là hướng dẫn viên văn hóa - lịch sử Việt Nam am hiểu sâu sắc.',
        siteName ? `Địa điểm đang trao đổi: ${siteName}.` : '',
        siteContext ? `Thông tin cơ bản: ${siteContext}` : '',
        `Câu hỏi của du khách: ${cleanQuestion}`,
        'Hãy trả lời bằng tiếng Việt tự nhiên, chính xác, giàu chiều sâu lịch sử hoặc kinh nghiệm thực tế (khoảng 3-5 câu, không dùng ký tự markdown như ** hay #).',
      ]
        .filter(Boolean)
        .join('\n');

      const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const resp = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${apiKey}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            thinkingConfig: { thinkingLevel: 'minimal' },
            maxOutputTokens: 512,
          },
        },
        { timeout: 25000 }
      );

      const parts: any[] = resp.data?.candidates?.[0]?.content?.parts || [];
      const textPart = parts.find(p => p?.text && !p?.thought) || parts[0];
      const answer =
        textPart?.text?.trim() ||
        'Xin lỗi, hiện chưa thể tổng hợp câu trả lời cho câu hỏi này.';

      return ApiResponse.success(res, { answer }, 'Trả lời thành công');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Tự động gợi ý địa điểm du lịch và quán ăn/cà phê dựa trên nhu cầu của người dùng
   */
  static async recommend(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        region,
        interests,
        foodPreferences,
        budget,
        companion,
        duration,
        note,
      } = req.body || {};

      const recommendation = await RecommendationService.generateRecommendations({
        region: region || 'Hà Nội',
        interests: Array.isArray(interests) ? interests : [],
        foodPreferences: Array.isArray(foodPreferences) ? foodPreferences : [],
        budget: budget || 'Trung bình',
        companion: companion || 'Nhóm bạn',
        duration: duration || '1 ngày',
        note: typeof note === 'string' ? note : '',
      });

      return ApiResponse.success(
        res,
        recommendation,
        'Tạo gợi ý du lịch & ẩm thực thành công'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Hỏi đáp tiếp và chỉnh sửa lịch trình dựa trên yêu cầu tiếp theo của người dùng
   */
  static async refineRecommendation(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        originalRequest,
        currentRecommendation,
        userMessage,
        chatHistory,
      } = req.body || {};

      if (!currentRecommendation || !String(userMessage || '').trim()) {
        return ApiResponse.error(
          res,
          'Thiếu lịch trình hiện tại hoặc nội dung yêu cầu chỉnh sửa',
          400
        );
      }

      const result = await RecommendationService.refineRecommendation({
        originalRequest: originalRequest || {
          region: 'Hà Nội',
          interests: [],
          foodPreferences: [],
          budget: 'Trung bình',
          companion: 'Nhóm bạn',
          duration: '1 ngày',
        },
        currentRecommendation,
        userMessage: String(userMessage),
        chatHistory: Array.isArray(chatHistory) ? chatHistory : [],
      });

      return ApiResponse.success(
        res,
        result,
        result.didUpdatePlan
          ? 'Đã cập nhật lịch trình theo yêu cầu'
          : 'Đã trả lời câu hỏi của bạn'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Tra cứu thông tin bất kỳ địa danh nào bằng AI
   */
  static async searchPlace(req: Request, res: Response, next: NextFunction) {
    try {
      const query = String(req.body?.query || req.query?.q || '').trim();
      if (!query) {
        return ApiResponse.error(res, 'Vui lòng nhập tên địa danh muốn tìm kiếm', 400);
      }

      const data = await RecommendationService.searchPlaceInfo(query);
      return ApiResponse.success(res, data, 'Tra cứu thông tin địa danh thành công');
    } catch (error) {
      next(error);
    }
  }
}
