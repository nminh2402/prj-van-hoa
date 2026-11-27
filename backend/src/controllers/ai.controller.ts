import { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { AiProxyService } from '../services/aiProxy.service';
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
        return ApiResponse.error(res, 'Chưa cấu hình GEMINI_API_KEY trên server', 500);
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

      const resp = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
        },
        { timeout: 15000 }
      );

      const answer =
        resp.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
        'Xin lỗi, hiện chưa thể tổng hợp câu trả lời cho câu hỏi này.';

      return ApiResponse.success(res, { answer }, 'Trả lời thành công');
    } catch (error) {
      next(error);
    }
  }
}
