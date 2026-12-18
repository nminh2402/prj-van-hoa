import { Router } from 'express';
import { AiController } from '../controllers/ai.controller';
import { upload } from '../middlewares/upload.middleware';

const router = Router();

// Upload 1 ảnh để nhận diện hiện vật
router.post('/detect', upload.single('file'), AiController.detect);

// Hỏi đáp chuyên sâu về di tích văn hóa
router.post('/ask', AiController.ask);

// Tự động gợi ý địa điểm du lịch và ăn uống dựa trên nhu cầu người dùng
router.post('/recommend', AiController.recommend);

// Hỏi đáp & chỉnh sửa lịch trình gợi ý dựa trên yêu cầu tiếp theo
router.post('/recommend/refine', AiController.refineRecommendation);

// Tra cứu thông tin bất kỳ địa danh nào bằng AI
router.post('/place-search', AiController.searchPlace);

export default router;
