import axios from 'axios';
import {
  AiPlaceSearchResult,
  BudgetLevel,
  CompanionType,
  MealSlotType,
  PlaceSearchFoodSpot,
  RecommendationTimelineItem,
  RecommendedFoodPlace,
  RecommendedTravelPlace,
  RefineRecommendationRequest,
  RefineRecommendationResponse,
  TravelRecommendationRequest,
  TravelRecommendationResponse,
  TripDurationType,
} from '@prj-van-hoa/shared';
import { logger } from '../utils/logger';

interface CuratedTravelSpot extends RecommendedTravelPlace {
  tags: string[];
  budgetLevels: BudgetLevel[];
  companions: CompanionType[];
}

interface CuratedFoodSpot extends RecommendedFoodPlace {
  budgetLevels: BudgetLevel[];
  companions: CompanionType[];
}

const CURATED_TRAVEL_SPOTS: CuratedTravelSpot[] = [
  // HÀ NỘI
  {
    id: 'rec-t-hn-1',
    name: 'Văn Miếu - Quốc Tử Giám',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    estimatedCost: '70.000đ',
    bestTime: '08:00 - 10:30',
    estimatedDuration: '90 phút',
    reason: 'Không gian cổ kính nhiều cây xanh, lưu giữ 82 Bia Tiến sĩ và biểu tượng Khuê Văn Các.',
    highlights: ['Di sản văn hóa', 'Chụp ảnh cổ phục', 'Phù hợp gia đình'],
    coordinates: { latitude: 21.0285, longitude: 105.8355 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình', 'yên tĩnh', 'cổ kính', 'di tích'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hn-2',
    name: 'Hồ Hoàn Kiếm & Phố cổ Hà Nội',
    region: 'Hà Nội',
    category: 'Phố cổ & Cảnh quan',
    address: 'Quận Hoàn Kiếm, Hà Nội',
    estimatedCost: 'Miễn phí',
    bestTime: '15:30 - 20:00',
    estimatedDuration: '2 giờ',
    reason: 'Trái tim Thủ đô, cực kỳ thuận tiện để dạo bộ, ngắm Tháp Rùa và kết hợp khám phá ẩm thực phố cổ.',
    highlights: ['Miễn phí', 'Đi bộ thư giãn', 'Gần nhiều quán ngon'],
    coordinates: { latitude: 21.0288, longitude: 105.8525 },
    tags: ['phố cổ', 'chụp ảnh', 'thư giãn', 'ẩm thực', 'cặp đôi', 'nhóm bạn', 'hồ gươm', 'đi bộ'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hn-3',
    name: 'Di tích Nhà tù Hỏa Lò',
    region: 'Hà Nội',
    category: 'Bảo tàng & Di tích',
    address: 'Số 1 Hỏa Lò, Hoàn Kiếm, Hà Nội',
    estimatedCost: '50.000đ',
    bestTime: '09:00 - 11:30 hoặc tour đêm',
    estimatedDuration: '90 phút',
    reason: 'Trải nghiệm thuyết minh tai nghe sống động, giúp hiểu sâu lịch sử hào hùng của dân tộc.',
    highlights: ['Thuyết minh hay', 'Gần trung tâm', 'Chi phí hợp lý'],
    coordinates: { latitude: 21.0253, longitude: 105.8465 },
    tags: ['văn hóa', 'lịch sử', 'bản địa', 'bảo tàng', 'một mình', 'nhóm bạn'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
  {
    id: 'rec-t-hn-4',
    name: 'Hoàng Thành Thăng Long',
    region: 'Hà Nội',
    category: 'Di sản UNESCO',
    address: '19C Hoàng Diệu, Ba Đình, Hà Nội',
    estimatedCost: '100.000đ',
    bestTime: '08:30 - 11:00',
    estimatedDuration: '2 giờ',
    reason: 'Quần thể di sản thế giới rộng rãi, lý tưởng để tìm hiểu 13 thế kỷ lịch sử và chụp ảnh Đoan Môn.',
    highlights: ['Di sản UNESCO', 'Không gian rộng', 'Khu khảo cổ'],
    coordinates: { latitude: 21.0352, longitude: 105.8403 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình', 'di sản'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hn-5',
    name: 'Chùa Trấn Quốc & Hồ Tây',
    region: 'Hà Nội',
    category: 'Tâm linh & Thiên nhiên',
    address: 'Đường Thanh Niên, Tây Hồ, Hà Nội',
    estimatedCost: 'Miễn phí',
    bestTime: '16:30 - 18:00 (Hoàng hôn)',
    estimatedDuration: '75 phút',
    reason: 'Ngôi chùa cổ nhất Hà Nội bên mặt hồ lộng gió, cực đẹp vào lúc hoàng hôn Hồ Tây.',
    highlights: ['Ngắm hoàng hôn', 'Miễn phí', 'Không gian thanh tịnh'],
    coordinates: { latitude: 21.0478, longitude: 105.8369 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'tâm linh', 'yên tĩnh', 'cặp đôi', 'hoàng hôn'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Gia đình'],
  },
  {
    id: 'rec-t-hn-6',
    name: 'Làng gốm cổ Bát Tràng',
    region: 'Hà Nội',
    category: 'Làng nghề bản địa',
    address: 'Xã Bát Tràng, Gia Lâm, Hà Nội',
    estimatedCost: '60.000đ - 150.000đ',
    bestTime: '09:00 - 15:00',
    estimatedDuration: '3 giờ',
    reason: 'Trải nghiệm tự tay vuốt gốm, tham quan Bảo tàng Gốm kiến trúc bàn xoay độc đáo, rất hợp đi nhóm bạn và gia đình.',
    highlights: ['Tự làm gốm', 'Bảo tàng kiến trúc đẹp', 'Mua quà thủ công'],
    coordinates: { latitude: 20.9776, longitude: 105.9154 },
    tags: ['bản địa', 'trải nghiệm', 'gia đình', 'nhóm bạn', 'chụp ảnh', 'trẻ em'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // NINH BÌNH
  {
    id: 'rec-t-nb-1',
    name: 'Quần thể Danh thắng Tràng An',
    region: 'Ninh Bình',
    category: 'Di sản Thiên nhiên & Văn hóa',
    address: 'Tràng An, Hoa Lư, Ninh Bình',
    estimatedCost: '250.000đ',
    bestTime: '07:30 - 11:00',
    estimatedDuration: '3 giờ',
    reason: 'Ngồi thuyền xuyên hang động kỳ ảo giữa núi đá vôi và sông nước trong xanh, trải nghiệm không thể bỏ lỡ tại Ninh Bình.',
    highlights: ['Đi thuyền xuyên hang', 'Di sản kép UNESCO', 'Thiên nhiên hùng vĩ'],
    coordinates: { latitude: 20.2506, longitude: 105.9375 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'gia đình', 'văn hóa', 'lịch sử'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-nb-2',
    name: 'Hang Múa (Đỉnh Ngọa Long)',
    region: 'Ninh Bình',
    category: 'Cảnh quan & Check-in',
    address: 'Thôn Khê Đầu Hạ, Ninh Xuân, Hoa Lư, Ninh Bình',
    estimatedCost: '100.000đ',
    bestTime: '15:30 - 17:30',
    estimatedDuration: '90 phút',
    reason: 'Chinh phục 486 bậc đá để thu trọn toàn cảnh cánh đồng lúa Tam Cốc và dòng sông Ngô Đồng từ trên cao.',
    highlights: ['View toàn cảnh', 'Săn ảnh đẹp', 'Hoàng hôn tuyệt đẹp'],
    coordinates: { latitude: 20.2323, longitude: 105.9372 },
    tags: ['chụp ảnh', 'thiên nhiên', 'nhóm bạn', 'cặp đôi', 'check-in'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
  {
    id: 'rec-t-nb-3',
    name: 'Cố đô Hoa Lư',
    region: 'Ninh Bình',
    category: 'Di tích lịch sử',
    address: 'Trường Yên, Hoa Lư, Ninh Bình',
    estimatedCost: '20.000đ',
    bestTime: '08:00 - 10:00',
    estimatedDuration: '75 phút',
    reason: 'Kinh đô đầu tiên của nhà nước phong kiến tập quyền Việt Nam với đền vua Đinh, vua Lê uy nghiêm.',
    highlights: ['Chi phí thấp', 'Lịch sử triều Đinh - Lê', 'Gần Tràng An'],
    coordinates: { latitude: 20.2825, longitude: 105.9082 },
    tags: ['văn hóa', 'lịch sử', 'gia đình', 'tiết kiệm', 'yên tĩnh'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // HUẾ
  {
    id: 'rec-t-hue-1',
    name: 'Đại Nội Huế (Hoàng Thành)',
    region: 'Huế',
    category: 'Di sản UNESCO',
    address: 'Đường 23/8, Thuận Hòa, TP. Huế',
    estimatedCost: '200.000đ',
    bestTime: '07:30 - 10:30',
    estimatedDuration: '2.5 giờ',
    reason: 'Trung tâm quyền lực triều Nguyễn với Ngọ Môn, Điện Thái Hòa và kiến trúc cung đình rực rỡ.',
    highlights: ['Di sản Thế giới', 'Kiến trúc cung đình', 'Chụp ảnh áo dài'],
    coordinates: { latitude: 16.4698, longitude: 107.5784 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình', 'di sản'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hue-2',
    name: 'Chùa Thiên Mụ & Sông Hương',
    region: 'Huế',
    category: 'Tâm linh & Cảnh quan',
    address: 'Nguyễn Phúc Nguyên, Hương Long, TP. Huế',
    estimatedCost: 'Miễn phí',
    bestTime: '16:00 - 17:45',
    estimatedDuration: '60 phút',
    reason: 'Biểu tượng xứ Huế bên bờ sông Hương thơ mộng, mang lại cảm giác bình yên sâu lắng.',
    highlights: ['Miễn phí', 'Tháp Phước Duyên', 'Ngắm hoàng hôn sông Hương'],
    coordinates: { latitude: 16.4535, longitude: 107.5449 },
    tags: ['thiên nhiên', 'thư giãn', 'văn hóa', 'yên tĩnh', 'chụp ảnh', 'cặp đôi', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hue-3',
    name: 'Lăng Tự Đức & Làng Hương Thủy Xuân',
    region: 'Huế',
    category: 'Di tích & Trải nghiệm',
    address: 'Thủy Xuân, TP. Huế',
    estimatedCost: '150.000đ',
    bestTime: '08:30 - 11:00',
    estimatedDuration: '2 giờ',
    reason: 'Lăng tẩm thơ mộng nhất xứ Huế kết hợp trải nghiệm làm hương và check-in rực rỡ sắc màu tại Thủy Xuân.',
    highlights: ['Cảnh hồ sen & thông xanh', 'Check-in làng hương', 'Trải nghiệm thủ công'],
    coordinates: { latitude: 16.4328, longitude: 107.5656 },
    tags: ['văn hóa', 'chụp ảnh', 'bản địa', 'thiên nhiên', 'cặp đôi', 'nhóm bạn'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // HỘI AN
  {
    id: 'rec-t-ha-1',
    name: 'Phố cổ Hội An & Chùa Cầu',
    region: 'Hội An',
    category: 'Phố cổ Di sản',
    address: 'Phường Minh An, TP. Hội An, Quảng Nam',
    estimatedCost: '80.000đ',
    bestTime: '16:00 - 21:00',
    estimatedDuration: '3 giờ',
    reason: 'Phố tường vàng rêu phong, lung linh đèn lồng về đêm và thả hoa đăng trên sông Hoài đầy lãng mạn.',
    highlights: ['Đèn lồng về đêm', 'Thả hoa đăng', 'Kiến trúc cổ'],
    coordinates: { latitude: 15.8771, longitude: 108.3263 },
    tags: ['phố cổ', 'văn hóa', 'chụp ảnh', 'cặp đôi', 'gia đình', 'thư giãn', 'ẩm thực'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-ha-2',
    name: 'Rừng dừa Bảy Mẫu',
    region: 'Hội An',
    category: 'Sinh thái & Bản địa',
    address: 'Xã Cẩm Thanh, TP. Hội An, Quảng Nam',
    estimatedCost: '150.000đ',
    bestTime: '08:30 - 11:00',
    estimatedDuration: '90 phút',
    reason: 'Trải nghiệm ngồi thuyền thúng len lỏi rừng dừa nước, xem múa thúng vui nhộn cực hợp nhóm bạn và gia đình.',
    highlights: ['Đi thuyền thúng', 'Gần gũi thiên nhiên', 'Vui nhộn cho trẻ em'],
    coordinates: { latitude: 15.8749, longitude: 108.3748 },
    tags: ['thiên nhiên', 'bản địa', 'gia đình', 'nhóm bạn', 'trẻ em', 'trải nghiệm'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-ha-3',
    name: 'Biển An Bàng',
    region: 'Hội An',
    category: 'Biển & Thư giãn',
    address: 'Phường Cẩm An, TP. Hội An, Quảng Nam',
    estimatedCost: 'Miễn phí',
    bestTime: '06:00 - 08:30 hoặc 16:00 - 18:00',
    estimatedDuration: '90 phút',
    reason: 'Bãi biển yên bình chỉ cách phố cổ 10 phút, nhiều beach club phong cách mộc mạc để nghỉ ngơi.',
    highlights: ['Miễn phí', 'Bãi cát mịn', 'Không gian chill'],
    coordinates: { latitude: 15.9136, longitude: 108.3404 },
    tags: ['thiên nhiên', 'thư giãn', 'cặp đôi', 'nhóm bạn', 'biển'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // ĐÀ NẴNG
  {
    id: 'rec-t-dn-1',
    name: 'Danh thắng Ngũ Hành Sơn',
    region: 'Đà Nẵng',
    category: 'Di tích & Thiên nhiên',
    address: '81 Huyền Trân Công Chúa, Ngũ Hành Sơn, Đà Nẵng',
    estimatedCost: '40.000đ',
    bestTime: '07:30 - 10:30',
    estimatedDuration: '2 giờ',
    reason: 'Quần thể hang động kỳ bí, chùa cổ linh thiêng và góc nhìn ra biển Non Nước tuyệt đẹp.',
    highlights: ['Động Huyền Không', 'Làng đá mỹ nghệ', 'Giá vé rẻ'],
    coordinates: { latitude: 16.0024, longitude: 108.2636 },
    tags: ['văn hóa', 'lịch sử', 'thiên nhiên', 'chụp ảnh', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-dn-2',
    name: 'Bán đảo Sơn Trà & Chùa Linh Ứng',
    region: 'Đà Nẵng',
    category: 'Thiên nhiên & Tâm linh',
    address: 'Hoàng Sa, Thọ Quang, Sơn Trà, Đà Nẵng',
    estimatedCost: 'Miễn phí',
    bestTime: '15:30 - 17:30',
    estimatedDuration: '2 giờ',
    reason: 'Cung đường ven biển tuyệt mỹ với tượng Phật Quan Âm cao 67m hướng ra vịnh Đà Nẵng.',
    highlights: ['Miễn phí', 'View biển đỉnh cao', 'Không khí trong lành'],
    coordinates: { latitude: 16.1003, longitude: 108.2775 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'gia đình', 'cặp đôi'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-dn-3',
    name: 'Bảo tàng Điêu khắc Chăm & Cầu Rồng',
    region: 'Đà Nẵng',
    category: 'Văn hóa & Phố đêm',
    address: '02 Đường 2 Tháng 9, Hải Châu, Đà Nẵng',
    estimatedCost: '60.000đ',
    bestTime: '16:00 - 21:00',
    estimatedDuration: '2 giờ',
    reason: 'Tìm hiểu nghệ thuật điêu khắc Chăm Pa độc đáo rồi tản bộ bờ sông Hàn ngắm Cầu Rồng lên đèn.',
    highlights: ['Hiện vật Chăm quý hiếm', 'Sông Hàn về đêm', 'Trung tâm thành phố'],
    coordinates: { latitude: 16.0606, longitude: 108.2236 },
    tags: ['văn hóa', 'lịch sử', 'bản địa', 'nhóm bạn', 'cặp đôi'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // TP.HCM
  {
    id: 'rec-t-hcm-1',
    name: 'Dinh Độc Lập & Bưu điện Thành phố',
    region: 'TP.HCM',
    category: 'Di tích lịch sử & Kiến trúc',
    address: '135 Nam Kỳ Khởi Nghĩa, Quận 1, TP.HCM',
    estimatedCost: '65.000đ',
    bestTime: '08:30 - 11:30',
    estimatedDuration: '2 giờ',
    reason: 'Hai công trình biểu tượng kiến trúc và lịch sử ngay lõi Quận 1, cực tiện kết hợp Đường Sách.',
    highlights: ['Di tích lịch sử', 'Kiến trúc Đông Dương', 'Gần Đường Sách'],
    coordinates: { latitude: 10.7769, longitude: 106.6953 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình', 'phố cổ'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-hcm-2',
    name: 'Bảo tàng Chứng tích Chiến tranh',
    region: 'TP.HCM',
    category: 'Bảo tàng lịch sử',
    address: '28 Võ Văn Tần, Quận 3, TP.HCM',
    estimatedCost: '40.000đ',
    bestTime: '09:00 - 11:30',
    estimatedDuration: '90 phút',
    reason: 'Không gian trưng bày giàu cảm xúc, được du khách trong và ngoài nước đánh giá rất cao.',
    highlights: ['Tư liệu sâu sắc', 'Giá vé dễ chịu', 'Ngay trung tâm'],
    coordinates: { latitude: 10.7795, longitude: 106.6921 },
    tags: ['văn hóa', 'lịch sử', 'bản địa', 'một mình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
  {
    id: 'rec-t-hcm-3',
    name: 'Chợ Lớn & Chùa Bà Thiên Hậu',
    region: 'TP.HCM',
    category: 'Văn hóa bản địa & Phố cổ',
    address: '710 Nguyễn Trãi, Quận 5, TP.HCM',
    estimatedCost: 'Miễn phí',
    bestTime: '15:00 - 18:00',
    estimatedDuration: '2 giờ',
    reason: 'Khám phá nét giao thoa văn hóa Việt - Hoa lâu đời cùng thiên đường ẩm thực dimsum, chè và mì kéo tay.',
    highlights: ['Kiến trúc cổ Quận 5', 'Gần nhiều quán ngon', 'Check-in đậm chất điện ảnh'],
    coordinates: { latitude: 10.7534, longitude: 106.6612 },
    tags: ['phố cổ', 'văn hóa', 'bản địa', 'chụp ảnh', 'ẩm thực'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // ĐÀ LẠT
  {
    id: 'rec-t-dl-1',
    name: 'Ga Đà Lạt & Dinh Bảo Đại',
    region: 'Đà Lạt',
    category: 'Kiến trúc cổ & Lịch sử',
    address: '01 Quang Trung, Phường 10, TP. Đà Lạt',
    estimatedCost: '50.000đ',
    bestTime: '08:00 - 10:30',
    estimatedDuration: '90 phút',
    reason: 'Nhà ga cổ đẹp nhất Đông Dương với đầu tàu hơi nước và kiến trúc Art Deco siêu ăn ảnh.',
    highlights: ['Kiến trúc cổ điển', 'Tàu hỏa đi Trại Mát', 'Check-in vintage'],
    coordinates: { latitude: 11.9422, longitude: 108.4547 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'cặp đôi', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-t-dl-2',
    name: 'Hồ Xuân Hương & Đồi Chè Cầu Đất',
    region: 'Đà Lạt',
    category: 'Thiên nhiên & Thư giãn',
    address: 'Trung tâm TP. Đà Lạt & Xuân Trường',
    estimatedCost: 'Miễn phí',
    bestTime: '06:00 - 09:00 hoặc 16:00 - 18:00',
    estimatedDuration: '2.5 giờ',
    reason: 'Tận hưởng không khí se lạnh, săn mây sáng sớm và dạo quanh mặt hồ đầy thơ mộng.',
    highlights: ['Khí hậu mát mẻ', 'Săn mây & đồi chè', 'Thư giãn tuyệt đối'],
    coordinates: { latitude: 11.9404, longitude: 108.4426 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'cặp đôi', 'nhóm bạn', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
];

const CURATED_FOOD_SPOTS: CuratedFoodSpot[] = [
  // HÀ NỘI
  {
    id: 'rec-f-hn-1',
    name: 'Phở Gia Truyền Bát Đàn',
    region: 'Hà Nội',
    dishSpecialty: 'Phở bò tái nạm nước dùng ninh xương trong ngọt',
    mealType: 'Sáng',
    address: '49 Bát Đàn, Hoàn Kiếm, Hà Nội',
    priceRange: '55.000đ - 70.000đ',
    openingHours: '06:00 - 10:00 & 18:00 - 20:30',
    reason: 'Hương vị phở Hà Nội cổ truyền nổi tiếng hàng chục năm ngay khu phố cổ.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'phở', 'phố cổ'],
    coordinates: { latitude: 21.0332, longitude: 105.8469 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hn-2',
    name: 'Bún Chả Đắc Kim Hàng Mành',
    region: 'Hà Nội',
    dishSpecialty: 'Bún chả nướng than hoa kèm nem cua bể giòn rụm',
    mealType: 'Trưa',
    address: '1 Hàng Mành, Hoàn Kiếm, Hà Nội',
    priceRange: '70.000đ - 110.000đ',
    openingHours: '09:00 - 21:00',
    reason: 'Suất ăn đầy đặn, thịt nướng thơm đậm vị, rất thuận tiện ghé ăn trưa sau khi tham quan Văn Miếu hoặc Hỏa Lò.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'bún chả', 'nhà hàng truyền thống'],
    coordinates: { latitude: 21.0319, longitude: 105.8477 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hn-3',
    name: 'Cà Phê Giảng (Cà phê trứng huyền thoại)',
    region: 'Hà Nội',
    dishSpecialty: 'Cà phê trứng nóng/đá béo mịn thơm ngậy',
    mealType: 'Cà phê',
    address: '39 Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội',
    priceRange: '35.000đ - 55.000đ',
    openingHours: '07:00 - 22:00',
    reason: 'Nơi khai sinh món cà phê trứng Hà Nội với không gian phố cổ mộc mạc, đậm chất hoài niệm.',
    tags: ['cà phê không gian cổ', 'đặc sản địa phương', 'cà phê trứng', 'check-in'],
    coordinates: { latitude: 21.0338, longitude: 105.8542 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hn-4',
    name: 'Chả Cá Thăng Long',
    region: 'Hà Nội',
    dishSpecialty: 'Chả cá lăng nướng nghệ ăn kèm thì là, mắm tôm và lạc rang',
    mealType: 'Tối',
    address: '6B Đường Thành, Hoàn Kiếm, Hà Nội',
    priceRange: '175.000đ - 250.000đ/người',
    openingHours: '10:30 - 21:30',
    reason: 'Không gian biệt thự cổ ấm cúng, đặc sản tinh hoa Hà Thành phù hợp bữa tối gia đình hoặc cặp đôi.',
    tags: ['nhà hàng truyền thống', 'đặc sản địa phương', 'gia đình', 'cặp đôi'],
    coordinates: { latitude: 21.0316, longitude: 105.8456 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hn-5',
    name: 'Cơm Chay Vị Lai',
    region: 'Hà Nội',
    dishSpecialty: 'Lẩu tiêu diêu, súp bí đỏ hoa hồng và các món chay thực dưỡng',
    mealType: 'Trưa',
    address: '67 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội',
    priceRange: '150.000đ - 250.000đ/người',
    openingHours: '10:30 - 21:30',
    reason: 'Không gian 5 tầng yên tĩnh mang cảm hứng thiền, đồ chay thanh đạm trình bày tinh tế.',
    tags: ['đồ chay thanh đạm', 'nhà hàng truyền thống', 'yên tĩnh', 'gia đình'],
    coordinates: { latitude: 21.0241, longitude: 105.8468 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Gia đình'],
  },

  // NINH BÌNH
  {
    id: 'rec-f-nb-1',
    name: 'Nhà hàng Đức Dê Ninh Bình',
    region: 'Ninh Bình',
    dishSpecialty: 'Dê tái chanh, dê nướng tảng và cơm cháy ruốc giòn tan',
    mealType: 'Trưa',
    address: '29 Đoàn Kết, Ninh Phong, TP. Ninh Bình',
    priceRange: '150.000đ - 250.000đ/người',
    openingHours: '09:00 - 22:00',
    reason: 'Đặc sản thịt dê núi Ninh Bình chuẩn vị, không gian rộng rãi, phục vụ nhanh cho khách đi Tràng An.',
    tags: ['đặc sản địa phương', 'nhà hàng truyền thống', 'gia đình', 'nhóm bạn'],
    coordinates: { latitude: 20.2412, longitude: 105.9746 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-nb-2',
    name: 'Miến Lươn Bà Phấn',
    region: 'Ninh Bình',
    dishSpecialty: 'Miến lươn nước đậm đà, lươn chiên giòn ăn kèm hoa chuối',
    mealType: 'Sáng',
    address: '999 Trần Hưng Đạo, TP. Ninh Bình',
    priceRange: '45.000đ - 60.000đ',
    openingHours: '06:00 - 14:00',
    reason: 'Quán ăn sáng nổi tiếng lâu đời của người dân địa phương với giá bình dân.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'tiết kiệm'],
    coordinates: { latitude: 20.2529, longitude: 105.9721 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-nb-3',
    name: 'Chookie’s Beer Garden & Coffee',
    region: 'Ninh Bình',
    dishSpecialty: 'Cà phê pha máy, sinh tố trái cây và món ăn nhẹ kiểu Á - Âu',
    mealType: 'Cà phê',
    address: '17 Lương Văn Tụy, TP. Ninh Bình',
    priceRange: '40.000đ - 120.000đ',
    openingHours: '07:30 - 22:00',
    reason: 'Không gian sân vườn xanh mát để nghỉ chân sau khi leo Hang Múa hoặc đi thuyền Tràng An.',
    tags: ['cà phê không gian cổ', 'đồ chay thanh đạm', 'thư giãn'],
    coordinates: { latitude: 20.2554, longitude: 105.9742 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },

  // HUẾ
  {
    id: 'rec-f-hue-1',
    name: 'Bún Bò Huế Bà Tuyết',
    region: 'Huế',
    dishSpecialty: 'Bún bò Huế chuẩn vị mắm ruốc, chả cua và giò heo mềm',
    mealType: 'Sáng',
    address: '47 Nguyễn Công Trứ, Phú Hội, TP. Huế',
    priceRange: '40.000đ - 60.000đ',
    openingHours: '06:00 - 11:00',
    reason: 'Nước dùng thơm lừng sả ruốc đúng điệu Cố đô, khởi đầu hoàn hảo trước khi vào Đại Nội.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'bún bò'],
    coordinates: { latitude: 16.4692, longitude: 107.5955 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hue-2',
    name: 'Quán Bánh Bèo Nậm Lọc Bà Đỏ',
    region: 'Huế',
    dishSpecialty: 'Combo bánh bèo chén, bánh nậm, bánh bột lọc và nem lụi',
    mealType: 'Chiều / Ăn vặt',
    address: '08 Nguyễn Bỉnh Khiêm, Phú Cát, TP. Huế',
    priceRange: '50.000đ - 100.000đ',
    openingHours: '08:00 - 21:00',
    reason: 'Thưởng thức trọn bộ bánh truyền thống xứ Huế trong một bữa, nước chấm pha rất vừa miệng.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'nhà hàng truyền thống'],
    coordinates: { latitude: 16.4765, longitude: 107.5881 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hue-3',
    name: 'Cà Phê Muối 142 Đặng Thái Thân',
    region: 'Huế',
    dishSpecialty: 'Cà phê muối nguyên bản béo mặn hài hòa',
    mealType: 'Cà phê',
    address: '142 Đặng Thái Thân, Thuận Hòa, TP. Huế',
    priceRange: '20.000đ - 35.000đ',
    openingHours: '06:30 - 22:00',
    reason: 'Quán gốc tạo nên trào lưu cà phê muối, nằm ngay khu vực gần Đại Nội Huế.',
    tags: ['cà phê không gian cổ', 'đặc sản địa phương', 'tiết kiệm'],
    coordinates: { latitude: 16.4731, longitude: 107.5736 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hue-4',
    name: 'Cơm Chay Liên Hoa',
    region: 'Huế',
    dishSpecialty: 'Bánh lọc chay, mít trộn chay và cơm sen cung đình',
    mealType: 'Trưa',
    address: '03 Lê Quý Đôn, Phú Hội, TP. Huế',
    priceRange: '50.000đ - 120.000đ',
    openingHours: '07:00 - 21:00',
    reason: 'Ẩm thực chay là tinh hoa đất Huế; quán Liên Hoa nổi tiếng món thanh đạm, giá hợp lý.',
    tags: ['đồ chay thanh đạm', 'nhà hàng truyền thống', 'đặc sản địa phương'],
    coordinates: { latitude: 16.4664, longitude: 107.5931 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Gia đình'],
  },

  // HỘI AN
  {
    id: 'rec-f-ha-1',
    name: 'Cơm Gà Bà Buội',
    region: 'Hội An',
    dishSpecialty: 'Cơm gà xé trộn rau răm, hành tây chua ngọt ăn kèm canh lòng',
    mealType: 'Trưa',
    address: '22 Phan Chu Trinh, Minh An, Hội An',
    priceRange: '45.000đ - 70.000đ',
    openingHours: '10:30 - 20:00',
    reason: 'Thương hiệu cơm gà lâu đời bậc nhất Hội An, hạt cơm vàng dẻo nấu bằng nước luộc gà.',
    tags: ['đặc sản địa phương', 'nhà hàng truyền thống', 'ẩm thực đường phố'],
    coordinates: { latitude: 15.8788, longitude: 108.3274 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-ha-2',
    name: 'Cao Lầu Không Gian Xanh & Bánh Mì Phượng',
    region: 'Hội An',
    dishSpecialty: 'Cao lầu sợi dai thịt xá xíu & bánh mì thập cẩm giòn thơm',
    mealType: 'Chiều / Ăn vặt',
    address: '687 Hai Bà Trưng & 2B Phan Chu Trinh, Hội An',
    priceRange: '30.000đ - 60.000đ',
    openingHours: '07:00 - 21:00',
    reason: 'Hai món ăn biểu tượng của phố cổ Hội An, ngon miệng và rất dễ vừa đi dạo vừa thưởng thức.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'tiết kiệm'],
    coordinates: { latitude: 15.8794, longitude: 108.3315 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-ha-3',
    name: 'Faifo Coffee (View mái ngói cổ)',
    region: 'Hội An',
    dishSpecialty: 'Cà phê rang xay thủ công, trà thảo mộc Mót',
    mealType: 'Cà phê',
    address: '130 Trần Phú, Minh An, Hội An',
    priceRange: '45.000đ - 75.000đ',
    openingHours: '08:00 - 21:30',
    reason: 'Tầng thượng ngắm toàn cảnh mái ngói rêu phong Hội An, cực lý tưởng để nghỉ chân và chụp ảnh hoàng hôn.',
    tags: ['cà phê không gian cổ', 'check-in', 'cặp đôi'],
    coordinates: { latitude: 15.8775, longitude: 108.3278 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },

  // ĐÀ NẴNG
  {
    id: 'rec-f-dn-1',
    name: 'Mì Quảng Bà Mua',
    region: 'Đà Nẵng',
    dishSpecialty: 'Mì Quảng tôm thịt, mì gà ta ăn kèm bánh tráng mè và rau sống',
    mealType: 'Sáng',
    address: '19 Trần Bình Trọng, Hải Châu, Đà Nẵng',
    priceRange: '45.000đ - 65.000đ',
    openingHours: '06:30 - 21:30',
    reason: 'Hương vị mì Quảng đậm đà chuẩn miền Trung, sạch sẽ và tiện di chuyển.',
    tags: ['đặc sản địa phương', 'nhà hàng truyền thống'],
    coordinates: { latitude: 16.0685, longitude: 108.2194 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-dn-2',
    name: 'Bánh Tráng Cuốn Thịt Heo Bà Mậu',
    region: 'Đà Nẵng',
    dishSpecialty: 'Thịt heo hai đầu da cuốn rau rừng chấm mắm nêm',
    mealType: 'Trưa',
    address: '35 Đỗ Thúc Tịnh, Cẩm Lệ, Đà Nẵng',
    priceRange: '80.000đ - 150.000đ/người',
    openingHours: '08:00 - 22:00',
    reason: 'Món đặc sản thanh mát rất hợp khẩu vị gia đình và nhóm bạn.',
    tags: ['đặc sản địa phương', 'nhà hàng truyền thống', 'gia đình'],
    coordinates: { latitude: 16.0268, longitude: 108.2096 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-dn-3',
    name: 'Hải sản Bé Mặn (Ven biển Mỹ Khê)',
    region: 'Đà Nẵng',
    dishSpecialty: 'Hải sản tươi sống chọn tại bể: chip chip hấp sả, mực hấp gừng',
    mealType: 'Tối',
    address: 'Lô 8 Võ Nguyên Giáp, Sơn Trà, Đà Nẵng',
    priceRange: '200.000đ - 350.000đ/người',
    openingHours: '09:00 - 23:00',
    reason: 'Thưởng thức hải sản tươi ngon trong gió biển mát rượi vào buổi tối.',
    tags: ['đặc sản địa phương', 'nhóm bạn', 'gia đình', 'hải sản'],
    coordinates: { latitude: 16.0682, longitude: 108.2464 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },

  // TP.HCM
  {
    id: 'rec-f-hcm-1',
    name: 'Cơm Tấm Ba Ghiền',
    region: 'TP.HCM',
    dishSpecialty: 'Cơm tấm sườn nướng nguyên tảng, bì chả trứng ốp la',
    mealType: 'Trưa',
    address: '84 Đặng Văn Ngữ, Phú Nhuận, TP.HCM',
    priceRange: '80.000đ - 120.000đ',
    openingHours: '07:30 - 20:30',
    reason: 'Quán cơm tấm nổi danh Sài Gòn được Michelin Bib Gourmand vinh danh.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố'],
    coordinates: { latitude: 10.7932, longitude: 106.6708 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-hcm-2',
    name: 'Cà Phê Vợt Cheo Leo (Từ 1938)',
    region: 'TP.HCM',
    dishSpecialty: 'Cà phê sữa đá pha vợt siêu thơm, bạc xỉu Sài Gòn xưa',
    mealType: 'Cà phê',
    address: '109/36 Nguyễn Thiện Thuật, Quận 3, TP.HCM',
    priceRange: '25.000đ - 40.000đ',
    openingHours: '05:15 - 18:45',
    reason: 'Trải nghiệm văn hóa cà phê vợt hơn 85 năm tuổi trong con hẻm nhỏ bình yên.',
    tags: ['cà phê không gian cổ', 'đặc sản địa phương', 'tiết kiệm'],
    coordinates: { latitude: 10.7689, longitude: 106.6798 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
  {
    id: 'rec-f-hcm-3',
    name: 'Cục Gạch Quán (Cơm nhà Việt xưa)',
    region: 'TP.HCM',
    dishSpecialty: 'Đậu hũ chiên sả ớt, cá kho tộ, canh chua bông điên điển',
    mealType: 'Tối',
    address: '10 Đặng Tất, Quận 1, TP.HCM',
    priceRange: '250.000đ - 400.000đ/người',
    openingHours: '09:00 - 23:30',
    reason: 'Không gian nhà cổ đầy nghệ thuật, thực đơn cơm nhà truyền thống tinh tế và có nhiều món chay ngon.',
    tags: ['nhà hàng truyền thống', 'đồ chay thanh đạm', 'gia đình', 'cặp đôi'],
    coordinates: { latitude: 10.7915, longitude: 106.6889 },
    budgetLevels: ['Thoải mái', 'Trung bình'],
    companions: ['Cặp đôi', 'Gia đình', 'Nhóm bạn'],
  },

  // ĐÀ LẠT
  {
    id: 'rec-f-dl-1',
    name: 'Bánh Căn Lệ Yersin',
    region: 'Đà Lạt',
    dishSpecialty: 'Bánh căn trứng cút/bò nóng hổi chấm nước mắm xíu mại',
    mealType: 'Sáng',
    address: '27/44 Yersin, Phường 10, TP. Đà Lạt',
    priceRange: '40.000đ - 60.000đ',
    openingHours: '07:00 - 10:30 & 15:30 - 18:00',
    reason: 'Món ăn sáng ấm bụng đặc trưng giữa tiết trời se lạnh, nằm ngay gần Ga Đà Lạt.',
    tags: ['đặc sản địa phương', 'ẩm thực đường phố', 'tiết kiệm'],
    coordinates: { latitude: 11.9411, longitude: 108.4519 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-dl-2',
    name: 'Lẩu Gà Lá É Tao Ngộ',
    region: 'Đà Lạt',
    dishSpecialty: 'Lẩu gà ta lá é măng tươi cay nhẹ thơm nồng',
    mealType: 'Tối',
    address: '05 Đường 3/4, Phường 3, TP. Đà Lạt',
    priceRange: '120.000đ - 180.000đ/người',
    openingHours: '08:00 - 22:00',
    reason: 'Món lẩu trứ danh cho buổi tối se lạnh ở Đà Lạt, cực hợp nhóm bạn và gia đình.',
    tags: ['đặc sản địa phương', 'nhà hàng truyền thống', 'nhóm bạn', 'gia đình'],
    coordinates: { latitude: 11.9301, longitude: 108.4472 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'rec-f-dl-3',
    name: 'Tiệm Cà Phê Túi Mơ To',
    region: 'Đà Lạt',
    dishSpecialty: 'Cà phê nóng, trà atiso và bánh ngọt trong vườn cúc họa mi',
    mealType: 'Cà phê',
    address: 'Hẻm 31 Sào Nam, Phường 11, TP. Đà Lạt',
    priceRange: '55.000đ - 85.000đ',
    openingHours: '07:45 - 21:45',
    reason: 'View thung lũng nhà kính cực đẹp, không gian gỗ vintage ấm áp.',
    tags: ['cà phê không gian cổ', 'check-in', 'thư giãn', 'cặp đôi'],
    coordinates: { latitude: 11.9547, longitude: 108.4774 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
];

const VALID_MEAL_TYPES: MealSlotType[] = ['Sáng', 'Trưa', 'Chiều / Ăn vặt', 'Tối', 'Cà phê'];

function normalizeMealType(raw: unknown): MealSlotType {
  const val = String(raw || '').trim();
  if (VALID_MEAL_TYPES.includes(val as MealSlotType)) {
    return val as MealSlotType;
  }
  const lower = val.toLowerCase();
  if (lower.includes('sáng')) return 'Sáng';
  if (lower.includes('trưa')) return 'Trưa';
  if (lower.includes('tối')) return 'Tối';
  if (lower.includes('cà phê') || lower.includes('cafe') || lower.includes('coffee')) return 'Cà phê';
  return 'Chiều / Ăn vặt';
}

function normalizeCoordinates(raw: any) {
  if (!raw || typeof raw !== 'object') return undefined;
  const lat = Number(raw.latitude);
  const lng = Number(raw.longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
  if (lat < 8 || lat > 24 || lng < 102 || lng > 110) return undefined;
  return { latitude: lat, longitude: lng };
}

function scoreTokens(haystack: string, tokens: string[]): number {
  let score = 0;
  for (const token of tokens) {
    if (token.length >= 2 && haystack.includes(token)) {
      score += 3;
    }
  }
  return score;
}

export class RecommendationService {
  static async generateRecommendations(
    payload: TravelRecommendationRequest
  ): Promise<TravelRecommendationResponse> {
    const cleanPayload: TravelRecommendationRequest = {
      region: String(payload.region || 'Hà Nội').trim() || 'Hà Nội',
      interests: Array.isArray(payload.interests) ? payload.interests.map(String) : [],
      foodPreferences: Array.isArray(payload.foodPreferences)
        ? payload.foodPreferences.map(String)
        : [],
      budget: (payload.budget || 'Trung bình') as BudgetLevel,
      companion: (payload.companion || 'Nhóm bạn') as CompanionType,
      duration: (payload.duration || '1 ngày') as TripDurationType,
      note: payload.note ? String(payload.note).trim() : '',
    };

    const geminiResult = await this.tryGeminiRecommendation(cleanPayload);
    if (geminiResult) {
      return geminiResult;
    }

    return this.buildSmartFallback(cleanPayload);
  }

  private static async tryGeminiRecommendation(
    req: TravelRecommendationRequest
  ): Promise<TravelRecommendationResponse | null> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }

    const travelCount = req.duration === 'Nửa ngày' ? 3 : req.duration === '2 ngày 1 đêm' ? 5 : 4;
    const foodCount = req.duration === 'Nửa ngày' ? 2 : req.duration === '2 ngày 1 đêm' ? 5 : 4;

    const prompt = [
      'Bạn là chuyên gia tư vấn du lịch văn hóa & ẩm thực địa phương hàng đầu Việt Nam.',
      'Hãy tự động gợi ý các địa điểm du lịch và quán ăn/cà phê THỰC TẾ, NỔI TIẾNG, UY TÍN phù hợp nhất với nhu cầu dưới đây của người dùng:',
      `- Khu vực / Điểm đến: ${req.region}`,
      `- Sở thích du lịch: ${req.interests.length ? req.interests.join(', ') : 'Khám phá tổng hợp'}`,
      `- Gu ăn uống: ${req.foodPreferences.length ? req.foodPreferences.join(', ') : 'Đặc sản địa phương'}`,
      `- Mức ngân sách: ${req.budget}`,
      `- Đi cùng: ${req.companion}`,
      `- Thời lượng chuyến đi: ${req.duration}`,
      req.note ? `- Yêu cầu riêng của người dùng: ${req.note}` : '',
      '',
      `Hãy trả về ĐÚNG 1 JSON object hợp lệ (không thêm markdown \`\`\`json) theo đúng cấu trúc sau:`,
      `{`,
      `  "summary": "Tóm tắt 2 câu phong cách hành trình phù hợp nhu cầu người dùng",`,
      `  "estimatedTotalBudget": "Ví dụ: 350.000đ - 550.000đ / người",`,
      `  "travelPlaces": [`,
      `    {`,
      `      "id": "t-1",`,
      `      "name": "Tên địa điểm thực tế",`,
      `      "region": "${req.region === 'Tất cả' ? 'Tên tỉnh/thành' : req.region}",`,
      `      "category": "Ví dụ: Di tích lịch sử / Phố cổ / Thiên nhiên",`,
      `      "address": "Địa chỉ cụ thể",`,
      `      "estimatedCost": "Ví dụ: 50.000đ hoặc Miễn phí",`,
      `      "bestTime": "Khung giờ đẹp nhất",`,
      `      "estimatedDuration": "Ví dụ: 90 phút",`,
      `      "reason": "1-2 câu giải thích cụ thể vì sao hợp với nhu cầu user",`,
      `      "highlights": ["Điểm nổi bật 1", "Điểm nổi bật 2"],`,
      `      "coordinates": { "latitude": 21.0285, "longitude": 105.8355 }`,
      `    }`,
      `  ],`,
      `  "foodPlaces": [`,
      `    {`,
      `      "id": "f-1",`,
      `      "name": "Tên quán ăn / nhà hàng / quán cà phê thực tế",`,
      `      "region": "${req.region === 'Tất cả' ? 'Tên tỉnh/thành' : req.region}",`,
      `      "dishSpecialty": "Món đặc sản nên gọi",`,
      `      "mealType": "Một trong các giá trị: Sáng | Trưa | Chiều / Ăn vặt | Tối | Cà phê",`,
      `      "address": "Địa chỉ cụ thể",`,
      `      "priceRange": "Ví dụ: 50.000đ - 90.000đ",`,
      `      "openingHours": "Ví dụ: 07:00 - 21:00",`,
      `      "reason": "1-2 câu giải thích vì sao hợp gu ăn uống & ngân sách user",`,
      `      "tags": ["Đặc sản", "Gần điểm tham quan"],`,
      `      "coordinates": { "latitude": 21.0332, "longitude": 105.8469 }`,
      `    }`,
      `  ],`,
      `  "suggestedTimeline": [`,
      `    {`,
      `      "time": "08:00",`,
      `      "type": "food hoặc travel",`,
      `      "title": "Tên địa điểm/quán ăn",`,
      `      "activity": "Mô tả ngắn hoạt động/món nên thưởng thức",`,
      `      "estimatedCost": "Chi phí dự kiến"`,
      `    }`,
      `  ],`,
      `  "tips": ["Mẹo di chuyển/thời tiết/đặt bàn hữu ích 1", "Mẹo 2", "Mẹo 3"]`,
      `}`,
      `Lưu ý: Gợi ý đúng khoảng ${travelCount} địa điểm du lịch và ${foodCount} địa điểm ăn uống/cà phê. Tọa độ GPS ước lượng chính xác trong lãnh thổ Việt Nam. Không dùng ký tự markdown ** hay # trong nội dung chữ.`,
    ]
      .filter(Boolean)
      .join('\n');

    const candidateModels = Array.from(
      new Set([
        process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
        'gemini-3.5-flash-lite',
      ])
    );

    for (const model of candidateModels) {
      try {
        const resp = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.6,
              responseMimeType: 'application/json',
              thinkingConfig: { thinkingLevel: 'minimal' },
              maxOutputTokens: 4096,
            },
          },
          { timeout: 25000 }
        );

        const parts: any[] = resp.data?.candidates?.[0]?.content?.parts || [];
        const textPart = parts.find(p => p?.text && !p?.thought) || parts[0];
        const rawText: string = textPart?.text || '';
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) continue;

        const parsed = JSON.parse(jsonMatch[0]);
        if (
          !Array.isArray(parsed.travelPlaces) ||
          !Array.isArray(parsed.foodPlaces) ||
          parsed.travelPlaces.length === 0 ||
          parsed.foodPlaces.length === 0
        ) {
          continue;
        }

        const travelPlaces: RecommendedTravelPlace[] = parsed.travelPlaces.map(
          (item: any, idx: number) => ({
            id: String(item.id || `ai-travel-${idx + 1}`),
            name: String(item.name || 'Điểm tham quan nổi bật'),
            region: String(item.region || req.region),
            category: String(item.category || 'Du lịch & Văn hóa'),
            address: String(item.address || req.region),
            estimatedCost: String(item.estimatedCost || 'Miễn phí'),
            bestTime: String(item.bestTime || '08:00 - 17:00'),
            estimatedDuration: String(item.estimatedDuration || '90 phút'),
            reason: String(item.reason || 'Phù hợp với nhu cầu khám phá của bạn.'),
            highlights: Array.isArray(item.highlights)
              ? item.highlights.slice(0, 3).map(String)
              : ['Nổi bật'],
            coordinates: normalizeCoordinates(item.coordinates),
          })
        );

        const foodPlaces: RecommendedFoodPlace[] = parsed.foodPlaces.map(
          (item: any, idx: number) => ({
            id: String(item.id || `ai-food-${idx + 1}`),
            name: String(item.name || 'Quán đặc sản địa phương'),
            region: String(item.region || req.region),
            dishSpecialty: String(item.dishSpecialty || 'Đặc sản truyền thống'),
            mealType: normalizeMealType(item.mealType),
            address: String(item.address || req.region),
            priceRange: String(item.priceRange || '50.000đ - 120.000đ'),
            openingHours: String(item.openingHours || '07:00 - 21:00'),
            reason: String(item.reason || 'Hợp khẩu vị và thuận tiện trên hành trình.'),
            tags: Array.isArray(item.tags) ? item.tags.slice(0, 3).map(String) : ['Đặc sản'],
            coordinates: normalizeCoordinates(item.coordinates),
          })
        );

        const suggestedTimeline: RecommendationTimelineItem[] = Array.isArray(
          parsed.suggestedTimeline
        )
          ? parsed.suggestedTimeline.map((item: any) => ({
              time: String(item.time || '09:00'),
              type: item.type === 'food' ? 'food' : 'travel',
              title: String(item.title || 'Điểm dừng chân'),
              activity: String(item.activity || ''),
              estimatedCost: String(item.estimatedCost || 'Tùy chọn'),
            }))
          : this.composeTimeline(travelPlaces, foodPlaces, req.duration);

        const tips: string[] = Array.isArray(parsed.tips) && parsed.tips.length
          ? parsed.tips.slice(0, 4).map(String)
          : [
              'Nên khởi hành sớm để tránh đông đúc và có ánh sáng đẹp chụp ảnh.',
              'Mang theo nước uống và giày đế mềm thuận tiện đi bộ tham quan.',
            ];

        return {
          source: 'ai',
          summary: String(
            parsed.summary ||
              `Hành trình ${req.duration.toLowerCase()} tại ${req.region} kết hợp tham quan và thưởng thức đặc sản dành cho ${req.companion.toLowerCase()}.`
          ),
          estimatedTotalBudget: String(
            parsed.estimatedTotalBudget || this.estimateBudgetRange(req.budget, req.duration)
          ),
          travelPlaces,
          foodPlaces,
          suggestedTimeline,
          tips,
        };
      } catch (err: any) {
        logger.error(
          `[RecommendationService] Lỗi gọi Gemini (${model}):`,
          err.response?.data?.error?.message || err.message
        );
      }
    }

    return null;
  }

  private static buildSmartFallback(
    req: TravelRecommendationRequest
  ): TravelRecommendationResponse {
    const regionLower = req.region.toLowerCase();
    const interestTokens = req.interests
      .join(' ')
      .toLowerCase()
      .split(/[\s,\-/&]+/)
      .filter(Boolean);
    const foodTokens = req.foodPreferences
      .join(' ')
      .toLowerCase()
      .split(/[\s,\-/&]+/)
      .filter(Boolean);
    const noteTokens = (req.note || '')
      .toLowerCase()
      .split(/[\s,\-.;!?]+/)
      .filter(Boolean);

    const travelPool =
      req.region === 'Tất cả'
        ? CURATED_TRAVEL_SPOTS
        : CURATED_TRAVEL_SPOTS.filter(s => s.region.toLowerCase() === regionLower);
    const effectiveTravelPool = travelPool.length ? travelPool : CURATED_TRAVEL_SPOTS;

    const scoredTravel = effectiveTravelPool
      .map(spot => {
        let score = 0;
        if (spot.budgetLevels.includes(req.budget)) score += 3;
        if (spot.companions.includes(req.companion)) score += 3;
        const searchable = `${spot.name} ${spot.category} ${spot.reason} ${spot.tags.join(' ')}`.toLowerCase();
        score += scoreTokens(searchable, interestTokens);
        score += scoreTokens(searchable, noteTokens) * 1.5;
        return { spot, score };
      })
      .sort((a, b) => b.score - a.score);

    const foodPool =
      req.region === 'Tất cả'
        ? CURATED_FOOD_SPOTS
        : CURATED_FOOD_SPOTS.filter(f => f.region.toLowerCase() === regionLower);
    const effectiveFoodPool = foodPool.length ? foodPool : CURATED_FOOD_SPOTS;

    const scoredFood = effectiveFoodPool
      .map(spot => {
        let score = 0;
        if (spot.budgetLevels.includes(req.budget)) score += 3;
        if (spot.companions.includes(req.companion)) score += 2;
        const searchable = `${spot.name} ${spot.dishSpecialty} ${spot.mealType} ${spot.reason} ${spot.tags.join(' ')}`.toLowerCase();
        score += scoreTokens(searchable, foodTokens);
        score += scoreTokens(searchable, noteTokens) * 1.5;
        return { spot, score };
      })
      .sort((a, b) => b.score - a.score);

    const travelLimit = req.duration === 'Nửa ngày' ? 2 : req.duration === '2 ngày 1 đêm' ? 5 : 3;
    const foodLimit = req.duration === 'Nửa ngày' ? 2 : req.duration === '2 ngày 1 đêm' ? 4 : 3;

    const travelPlaces: RecommendedTravelPlace[] = scoredTravel
      .slice(0, travelLimit)
      .map(({ spot }) => ({
        id: spot.id,
        name: spot.name,
        region: spot.region,
        category: spot.category,
        address: spot.address,
        estimatedCost: spot.estimatedCost,
        bestTime: spot.bestTime,
        estimatedDuration: spot.estimatedDuration,
        reason: spot.reason,
        highlights: spot.highlights,
        coordinates: spot.coordinates,
      }));

    const foodPlaces: RecommendedFoodPlace[] = scoredFood
      .slice(0, foodLimit)
      .map(({ spot }) => ({
        id: spot.id,
        name: spot.name,
        region: spot.region,
        dishSpecialty: spot.dishSpecialty,
        mealType: spot.mealType,
        address: spot.address,
        priceRange: spot.priceRange,
        openingHours: spot.openingHours,
        reason: spot.reason,
        tags: spot.tags.slice(0, 3),
        coordinates: spot.coordinates,
      }));

    const suggestedTimeline = this.composeTimeline(travelPlaces, foodPlaces, req.duration);

    const interestSummary =
      req.interests.length > 0 ? req.interests.slice(0, 2).join(' & ') : 'văn hóa bản địa';
    const regionLabel = req.region === 'Tất cả' ? 'các điểm đến nổi bật Việt Nam' : req.region;

    return {
      source: 'smart-fallback',
      summary: `Gợi ý hành trình ${req.duration.toLowerCase()} tại ${regionLabel} dành cho ${req.companion.toLowerCase()}, ưu tiên ${interestSummary.toLowerCase()} với ngân sách ${req.budget.toLowerCase()}.`,
      estimatedTotalBudget: this.estimateBudgetRange(req.budget, req.duration),
      travelPlaces,
      foodPlaces,
      suggestedTimeline,
      tips: [
        `Ưu tiên di chuyển từ sáng sớm để trải nghiệm trọn vẹn không gian tại ${travelPlaces[0]?.name || regionLabel}.`,
        req.budget === 'Tiết kiệm'
          ? 'Nhiều di tích có chính sách giảm 50% vé cho học sinh, sinh viên và miễn phí trẻ em.'
          : 'Nên đặt bàn trước vào cuối tuần đối với các nhà hàng đặc sản nổi tiếng.',
        'Bạn có thể bấm "Xem trên bản đồ" để định vị và tối ưu đường đi giữa các điểm dừng.',
      ],
    };
  }

  private static composeTimeline(
    travels: RecommendedTravelPlace[],
    foods: RecommendedFoodPlace[],
    duration: TripDurationType
  ): RecommendationTimelineItem[] {
    const timeline: RecommendationTimelineItem[] = [];
    const morningFood = foods.find(f => f.mealType === 'Sáng');
    const lunchFood = foods.find(f => f.mealType === 'Trưa') || foods[0];
    const cafeOrSnack = foods.find(f => f.mealType === 'Cà phê' || f.mealType === 'Chiều / Ăn vặt');
    const dinnerFood = foods.find(f => f.mealType === 'Tối');

    if (morningFood) {
      timeline.push({
        time: '07:30',
        type: 'food',
        title: morningFood.name,
        activity: `Ăn sáng với ${morningFood.dishSpecialty}`,
        estimatedCost: morningFood.priceRange,
      });
    }

    if (travels[0]) {
      timeline.push({
        time: morningFood ? '08:30' : '08:00',
        type: 'travel',
        title: travels[0].name,
        activity: `Tham quan ${travels[0].category.toLowerCase()} (${travels[0].estimatedDuration})`,
        estimatedCost: travels[0].estimatedCost,
      });
    }

    if (travels[1]) {
      timeline.push({
        time: '10:30',
        type: 'travel',
        title: travels[1].name,
        activity: `Khám phá điểm dừng tiếp theo (${travels[1].estimatedDuration})`,
        estimatedCost: travels[1].estimatedCost,
      });
    }

    if (lunchFood && lunchFood.id !== morningFood?.id) {
      timeline.push({
        time: '12:15',
        type: 'food',
        title: lunchFood.name,
        activity: `Nghỉ trưa & thưởng thức ${lunchFood.dishSpecialty}`,
        estimatedCost: lunchFood.priceRange,
      });
    }

    if (duration !== 'Nửa ngày') {
      if (cafeOrSnack && cafeOrSnack.id !== lunchFood?.id) {
        timeline.push({
          time: '14:00',
          type: 'food',
          title: cafeOrSnack.name,
          activity: `Thư giãn với ${cafeOrSnack.dishSpecialty}`,
          estimatedCost: cafeOrSnack.priceRange,
        });
      }

      if (travels[2]) {
        timeline.push({
          time: '15:30',
          type: 'travel',
          title: travels[2].name,
          activity: `Check-in & tham quan buổi chiều (${travels[2].estimatedDuration})`,
          estimatedCost: travels[2].estimatedCost,
        });
      }

      if (dinnerFood) {
        timeline.push({
          time: '18:30',
          type: 'food',
          title: dinnerFood.name,
          activity: `Bữa tối đặc sản: ${dinnerFood.dishSpecialty}`,
          estimatedCost: dinnerFood.priceRange,
        });
      }
    }

    return timeline;
  }

  private static estimateBudgetRange(budget: BudgetLevel, duration: TripDurationType): string {
    const multiplier = duration === 'Nửa ngày' ? 0.6 : duration === '2 ngày 1 đêm' ? 2.2 : 1;
    const base: Record<BudgetLevel, [number, number]> = {
      'Tiết kiệm': [180, 320],
      'Trung bình': [350, 650],
      'Thoải mái': [700, 1300],
    };
    const [minK, maxK] = base[budget] || base['Trung bình'];
    const min = Math.round((minK * multiplier) / 10) * 10;
    const max = Math.round((maxK * multiplier) / 10) * 10;
    return `${min.toLocaleString('vi-VN')}.000đ - ${max.toLocaleString('vi-VN')}.000đ / người`;
  }

  /**
   * Tiếp tục hỏi đáp và chỉnh sửa lịch trình gợi ý dựa trên yêu cầu tiếp theo của user
   */
  static async refineRecommendation(
    payload: RefineRecommendationRequest
  ): Promise<RefineRecommendationResponse> {
    const cleanMessage = String(payload.userMessage || '').trim();
    if (!cleanMessage) {
      return {
        source: 'smart-fallback',
        reply: 'Bạn hãy nhập câu hỏi hoặc yêu cầu chỉnh sửa lịch trình nhé!',
        didUpdatePlan: false,
        updatedRecommendation: payload.currentRecommendation,
      };
    }

    const geminiResult = await this.tryGeminiRefine({
      ...payload,
      userMessage: cleanMessage,
    });
    if (geminiResult) {
      return geminiResult;
    }

    return this.buildSmartRefineFallback({
      ...payload,
      userMessage: cleanMessage,
    });
  }

  private static async tryGeminiRefine(
    payload: RefineRecommendationRequest
  ): Promise<RefineRecommendationResponse | null> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;

    const historyText = (payload.chatHistory || [])
      .slice(-6)
      .map(m => `${m.role === 'user' ? 'Người dùng' : 'Trợ lý'}: ${m.content}`)
      .join('\n');

    const prompt = [
      'Bạn là trợ lý tư vấn du lịch văn hóa & ẩm thực Việt Nam đang trò chuyện trực tiếp với người dùng về một lịch trình đã gợi ý.',
      '',
      'Nhu cầu ban đầu của người dùng:',
      JSON.stringify(payload.originalRequest),
      '',
      'Lịch trình & danh sách gợi ý HIỆN TẠI:',
      JSON.stringify(payload.currentRecommendation),
      historyText ? `\nLịch sử hội thoại gần nhất:\n${historyText}` : '',
      `\nTin nhắn / Yêu cầu mới nhất của người dùng: "${payload.userMessage}"`,
      '',
      'Hướng dẫn xử lý:',
      '1. Nếu người dùng CHỈ HỎI thông tin (ví dụ: di chuyển, thời tiết, trang phục, giờ mở cửa, có mệt không, đi cùng trẻ nhỏ thế nào...): trả lời chi tiết, tự nhiên trong "reply", đặt "didUpdatePlan": false và giữ nguyên "updatedRecommendation" giống lịch trình hiện tại.',
      '2. Nếu người dùng YÊU CẦU CHỈNH SỬA (ví dụ: đổi quán ăn sang đồ chay, thêm quán cà phê, bớt điểm cho đỡ mệt, đổi sang địa điểm miễn phí, xuất phát muộn/sớm hơn, thay điểm X bằng điểm Y, thêm bữa tối...): hãy cập nhật trực tiếp "travelPlaces", "foodPlaces", "suggestedTimeline", "estimatedTotalBudget", "summary", "tips" trong "updatedRecommendation" với địa điểm THỰC TẾ, giữ lại những mục người dùng không muốn đổi, đặt "didUpdatePlan": true và tóm tắt rõ ràng những điểm đã chỉnh sửa trong "reply".',
      '',
      'Trả về ĐÚNG 1 JSON object hợp lệ (không bọc markdown ```json) theo cấu trúc:',
      '{',
      '  "reply": "Câu trả lời tiếng Việt tự nhiên, thân thiện (2-5 câu, không dùng ** hoặc #)",',
      '  "didUpdatePlan": true hoặc false,',
      '  "updatedRecommendation": { ... giữ nguyên đúng schema của lịch trình hiện tại ... }',
      '}',
    ]
      .filter(Boolean)
      .join('\n');

    const candidateModels = Array.from(
      new Set([
        process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
        'gemini-3.5-flash-lite',
      ])
    );

    for (const model of candidateModels) {
      try {
        const resp = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.5,
              responseMimeType: 'application/json',
              thinkingConfig: { thinkingLevel: 'minimal' },
              maxOutputTokens: 4096,
            },
          },
          { timeout: 25000 }
        );

        const parts: any[] = resp.data?.candidates?.[0]?.content?.parts || [];
        const textPart = parts.find(p => p?.text && !p?.thought) || parts[0];
        const rawText: string = textPart?.text || '';
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) continue;

        const parsed = JSON.parse(jsonMatch[0]);
        const reply = String(parsed.reply || '').trim();
        if (!reply) continue;

        const didUpdatePlan = Boolean(parsed.didUpdatePlan);
        const rawUpdated = parsed.updatedRecommendation;

        let updatedRecommendation = payload.currentRecommendation;
        if (didUpdatePlan && rawUpdated && typeof rawUpdated === 'object') {
          const travelPlaces: RecommendedTravelPlace[] =
            Array.isArray(rawUpdated.travelPlaces) && rawUpdated.travelPlaces.length > 0
              ? rawUpdated.travelPlaces.map((item: any, idx: number) => ({
                  id: String(item.id || `ai-ref-t-${idx + 1}`),
                  name: String(item.name || 'Điểm tham quan'),
                  region: String(item.region || payload.originalRequest.region),
                  category: String(item.category || 'Du lịch & Văn hóa'),
                  address: String(item.address || payload.originalRequest.region),
                  estimatedCost: String(item.estimatedCost || 'Miễn phí'),
                  bestTime: String(item.bestTime || '08:00 - 17:00'),
                  estimatedDuration: String(item.estimatedDuration || '90 phút'),
                  reason: String(item.reason || 'Đã điều chỉnh theo yêu cầu của bạn.'),
                  highlights: Array.isArray(item.highlights)
                    ? item.highlights.slice(0, 3).map(String)
                    : ['Gợi ý mới'],
                  coordinates: normalizeCoordinates(item.coordinates),
                }))
              : payload.currentRecommendation.travelPlaces;

          const foodPlaces: RecommendedFoodPlace[] =
            Array.isArray(rawUpdated.foodPlaces) && rawUpdated.foodPlaces.length > 0
              ? rawUpdated.foodPlaces.map((item: any, idx: number) => ({
                  id: String(item.id || `ai-ref-f-${idx + 1}`),
                  name: String(item.name || 'Quán đặc sản'),
                  region: String(item.region || payload.originalRequest.region),
                  dishSpecialty: String(item.dishSpecialty || 'Đặc sản địa phương'),
                  mealType: normalizeMealType(item.mealType),
                  address: String(item.address || payload.originalRequest.region),
                  priceRange: String(item.priceRange || '50.000đ - 120.000đ'),
                  openingHours: String(item.openingHours || '07:00 - 21:00'),
                  reason: String(item.reason || 'Đã cập nhật theo khẩu vị bạn yêu cầu.'),
                  tags: Array.isArray(item.tags) ? item.tags.slice(0, 3).map(String) : ['Đặc sản'],
                  coordinates: normalizeCoordinates(item.coordinates),
                }))
              : payload.currentRecommendation.foodPlaces;

          const suggestedTimeline: RecommendationTimelineItem[] =
            Array.isArray(rawUpdated.suggestedTimeline) && rawUpdated.suggestedTimeline.length > 0
              ? rawUpdated.suggestedTimeline.map((item: any) => ({
                  time: String(item.time || '09:00'),
                  type: item.type === 'food' ? 'food' : 'travel',
                  title: String(item.title || 'Điểm dừng'),
                  activity: String(item.activity || ''),
                  estimatedCost: String(item.estimatedCost || 'Tùy chọn'),
                }))
              : this.composeTimeline(travelPlaces, foodPlaces, payload.originalRequest.duration);

          const tips =
            Array.isArray(rawUpdated.tips) && rawUpdated.tips.length > 0
              ? rawUpdated.tips.slice(0, 4).map(String)
              : payload.currentRecommendation.tips;

          updatedRecommendation = {
            source: 'ai',
            summary: String(rawUpdated.summary || payload.currentRecommendation.summary),
            estimatedTotalBudget: String(
              rawUpdated.estimatedTotalBudget || payload.currentRecommendation.estimatedTotalBudget
            ),
            travelPlaces,
            foodPlaces,
            suggestedTimeline,
            tips,
          };
        }

        return {
          source: 'ai',
          reply,
          didUpdatePlan,
          updatedRecommendation,
        };
      } catch (err: any) {
        logger.error(
          `[RecommendationService.refine] Lỗi gọi Gemini (${model}):`,
          err.response?.data?.error?.message || err.message
        );
      }
    }

    return null;
  }

  private static shiftTimelineHours(
    timeline: RecommendationTimelineItem[],
    deltaMinutes: number
  ): RecommendationTimelineItem[] {
    return timeline.map(item => {
      const match = item.time.match(/^(\d{1,2}):(\d{2})$/);
      if (!match) return item;
      const total = Math.max(
        6 * 60,
        Math.min(22 * 60, parseInt(match[1], 10) * 60 + parseInt(match[2], 10) + deltaMinutes)
      );
      const hh = String(Math.floor(total / 60)).padStart(2, '0');
      const mm = String(total % 60).padStart(2, '0');
      return { ...item, time: `${hh}:${mm}` };
    });
  }

  private static buildSmartRefineFallback(
    payload: RefineRecommendationRequest
  ): RefineRecommendationResponse {
    const msg = payload.userMessage.toLowerCase();
    const region = payload.originalRequest.region;
    const regionLower = region.toLowerCase();

    let travelPlaces = [...payload.currentRecommendation.travelPlaces];
    let foodPlaces = [...payload.currentRecommendation.foodPlaces];
    let timeline = [...payload.currentRecommendation.suggestedTimeline];
    let estimatedTotalBudget = payload.currentRecommendation.estimatedTotalBudget;
    let summary = payload.currentRecommendation.summary;
    const tips = [...payload.currentRecommendation.tips];

    const regionTravels = CURATED_TRAVEL_SPOTS.filter(
      t => region === 'Tất cả' || t.region.toLowerCase() === regionLower
    );
    const regionFoods = CURATED_FOOD_SPOTS.filter(
      f => region === 'Tất cả' || f.region.toLowerCase() === regionLower
    );

    const changes: string[] = [];
    let didUpdatePlan = false;

    // 1. Đổi sang đồ chay
    if (msg.includes('chay')) {
      const vegSpot =
        regionFoods.find(f => f.tags.some(t => t.includes('chay')) || f.name.toLowerCase().includes('chay')) ||
        CURATED_FOOD_SPOTS.find(f => f.name.toLowerCase().includes('chay'));

      const newVeg: RecommendedFoodPlace = vegSpot
        ? {
            id: vegSpot.id,
            name: vegSpot.name,
            region: vegSpot.region,
            dishSpecialty: vegSpot.dishSpecialty,
            mealType: 'Trưa',
            address: vegSpot.address,
            priceRange: vegSpot.priceRange,
            openingHours: vegSpot.openingHours,
            reason: 'Đã thay thế theo yêu cầu ăn chay thanh đạm của bạn.',
            tags: ['Đồ chay thanh đạm', 'Yên tĩnh'],
            coordinates: vegSpot.coordinates,
          }
        : {
            id: `veg-${Date.now()}`,
            name: `Nhà hàng Cơm Chay Thanh Đạm ${region}`,
            region,
            dishSpecialty: 'Cơm sen chay, nem rau củ và lẩu nấm thanh đạm',
            mealType: 'Trưa',
            address: `Khu trung tâm ${region}`,
            priceRange: '70.000đ - 150.000đ',
            openingHours: '09:00 - 21:00',
            reason: 'Đã thay thế bữa chính sang thực đơn chay theo yêu cầu của bạn.',
            tags: ['Đồ chay thanh đạm', 'Lành mạnh'],
          };

      const lunchIdx = foodPlaces.findIndex(f => f.mealType === 'Trưa');
      if (lunchIdx >= 0) {
        foodPlaces[lunchIdx] = newVeg;
      } else {
        foodPlaces = [newVeg, ...foodPlaces];
      }
      didUpdatePlan = true;
      changes.push(`đã đổi bữa ăn sang quán chay (${newVeg.name})`);
    }

    // 2. Thêm hoặc đổi quán cà phê
    if (msg.includes('cà phê') || msg.includes('cafe') || msg.includes('coffee')) {
      const existingIds = new Set(foodPlaces.map(f => f.id));
      const cafeSpot =
        regionFoods.find(f => f.mealType === 'Cà phê' && !existingIds.has(f.id)) ||
        regionFoods.find(f => f.mealType === 'Cà phê');

      const newCafe: RecommendedFoodPlace = cafeSpot
        ? {
            id: cafeSpot.id,
            name: cafeSpot.name,
            region: cafeSpot.region,
            dishSpecialty: cafeSpot.dishSpecialty,
            mealType: 'Cà phê',
            address: cafeSpot.address,
            priceRange: cafeSpot.priceRange,
            openingHours: cafeSpot.openingHours,
            reason: 'Bổ sung điểm dừng cà phê không gian đẹp theo yêu cầu của bạn.',
            tags: ['Cà phê không gian đẹp', 'Thư giãn'],
            coordinates: cafeSpot.coordinates,
          }
        : {
            id: `cafe-${Date.now()}`,
            name: `Tiệm Cà Phê Cổ ${region}`,
            region,
            dishSpecialty: 'Cà phê phin truyền thống, trà sen và bánh ngọt',
            mealType: 'Cà phê',
            address: `Khu phố trung tâm ${region}`,
            priceRange: '35.000đ - 65.000đ',
            openingHours: '07:00 - 22:00',
            reason: 'Bổ sung điểm nghỉ chân uống cà phê thư giãn theo yêu cầu.',
            tags: ['Cà phê không gian cổ', 'Check-in'],
          };

      if (!foodPlaces.some(f => f.id === newCafe.id)) {
        foodPlaces.push(newCafe);
      }
      didUpdatePlan = true;
      changes.push(`đã bổ sung quán cà phê ${newCafe.name}`);
    }

    // 3. Bớt điểm / rút gọn / đỡ mệt / nhẹ nhàng
    if (
      msg.includes('bớt') ||
      msg.includes('bỏ') ||
      msg.includes('xóa') ||
      msg.includes('rút gọn') ||
      msg.includes('đỡ mệt') ||
      msg.includes('nhẹ nhàng')
    ) {
      let removedName = '';
      if (msg.includes('điểm 1') || msg.includes('đầu tiên')) {
        if (travelPlaces.length > 1) removedName = travelPlaces.shift()!.name;
      } else if (msg.includes('điểm 2') || msg.includes('thứ 2') || msg.includes('thứ hai')) {
        if (travelPlaces.length > 1) removedName = travelPlaces.splice(1, 1)[0].name;
      } else {
        const matchedIdx = travelPlaces.findIndex(t =>
          msg.includes(t.name.toLowerCase().split(' ')[0]) &&
          msg.includes(t.name.toLowerCase().split(' ').slice(0, 2).join(' '))
        );
        if (matchedIdx >= 0 && travelPlaces.length > 1) {
          removedName = travelPlaces.splice(matchedIdx, 1)[0].name;
        } else if (travelPlaces.length > 1) {
          removedName = travelPlaces.pop()!.name;
        }
      }

      if (removedName) {
        didUpdatePlan = true;
        changes.push(`đã bỏ điểm "${removedName}" để hành trình thoáng và nhẹ nhàng hơn`);
      }
    }

    // 4. Thêm điểm tham quan
    if (
      (msg.includes('thêm') || msg.includes('bổ sung')) &&
      (msg.includes('điểm') || msg.includes('chơi') || msg.includes('tham quan') || msg.includes('du lịch'))
    ) {
      const existingIds = new Set(travelPlaces.map(t => t.id));
      const candidate = regionTravels.find(t => !existingIds.has(t.id));
      if (candidate) {
        travelPlaces.push({
          id: candidate.id,
          name: candidate.name,
          region: candidate.region,
          category: candidate.category,
          address: candidate.address,
          estimatedCost: candidate.estimatedCost,
          bestTime: candidate.bestTime,
          estimatedDuration: candidate.estimatedDuration,
          reason: `Đã thêm điểm mới theo yêu cầu của bạn: ${candidate.reason}`,
          highlights: candidate.highlights,
          coordinates: candidate.coordinates,
        });
        didUpdatePlan = true;
        changes.push(`đã thêm điểm tham quan ${candidate.name}`);
      }
    }

    // 5. Tiết kiệm hơn / miễn phí / rẻ hơn
    if (
      msg.includes('tiết kiệm') ||
      msg.includes('miễn phí') ||
      msg.includes('rẻ hơn') ||
      msg.includes('giảm chi phí')
    ) {
      const freeOrCheapTravels = regionTravels.filter(
        t => t.budgetLevels.includes('Tiết kiệm')
      );
      if (freeOrCheapTravels.length > 0) {
        travelPlaces = freeOrCheapTravels.slice(0, Math.max(2, travelPlaces.length)).map(t => ({
          id: t.id,
          name: t.name,
          region: t.region,
          category: t.category,
          address: t.address,
          estimatedCost: t.estimatedCost,
          bestTime: t.bestTime,
          estimatedDuration: t.estimatedDuration,
          reason: t.reason,
          highlights: t.highlights,
          coordinates: t.coordinates,
        }));
      }
      const cheapFoods = regionFoods.filter(f => f.budgetLevels.includes('Tiết kiệm'));
      if (cheapFoods.length > 0) {
        foodPlaces = cheapFoods.slice(0, Math.max(2, foodPlaces.length)).map(f => ({
          id: f.id,
          name: f.name,
          region: f.region,
          dishSpecialty: f.dishSpecialty,
          mealType: f.mealType,
          address: f.address,
          priceRange: f.priceRange,
          openingHours: f.openingHours,
          reason: f.reason,
          tags: f.tags.slice(0, 3),
          coordinates: f.coordinates,
        }));
      }
      estimatedTotalBudget = this.estimateBudgetRange('Tiết kiệm', payload.originalRequest.duration);
      didUpdatePlan = true;
      changes.push(`đã tối ưu lại các điểm miễn phí/giá mềm (ước tính mới: ${estimatedTotalBudget})`);
    }

    // 6. Đổi khung giờ xuất phát
    let timeShift = 0;
    if (msg.includes('muộn hơn') || msg.includes('9h') || msg.includes('9 giờ') || msg.includes('ngủ nướng')) {
      timeShift = 60;
      didUpdatePlan = true;
      changes.push('đã lùi giờ xuất phát muộn hơn 1 tiếng để bạn thong thả nghỉ ngơi');
    } else if (msg.includes('sớm hơn') || msg.includes('7h') || msg.includes('7 giờ')) {
      timeShift = -45;
      didUpdatePlan = true;
      changes.push('đã đẩy giờ xuất phát sớm hơn 45 phút để tránh đông đúc và nắng gắt');
    }

    if (didUpdatePlan) {
      timeline = this.composeTimeline(travelPlaces, foodPlaces, payload.originalRequest.duration);
      if (timeShift !== 0) {
        timeline = this.shiftTimelineHours(timeline, timeShift);
      }
      summary = `${payload.currentRecommendation.summary} (Đã điều chỉnh theo yêu cầu mới nhất của bạn.)`;

      return {
        source: 'smart-fallback',
        reply: `Mình đã cập nhật lịch trình ngay cho bạn: ${changes.join('; ')}. Bạn hãy xem lại các thẻ Du lịch, Ăn uống và Lịch trình phía trên nhé!`,
        didUpdatePlan: true,
        updatedRecommendation: {
          source: 'smart-fallback',
          summary,
          estimatedTotalBudget,
          travelPlaces,
          foodPlaces,
          suggestedTimeline: timeline,
          tips,
        },
      };
    }

    // Câu hỏi tư vấn không thay đổi lịch trình
    let answer = `Lịch trình hiện tại tại ${region} gồm ${travelPlaces.length} điểm tham quan và ${foodPlaces.length} điểm ăn uống với tổng ngân sách dự kiến ${estimatedTotalBudget}.`;
    if (msg.includes('đi bộ') || msg.includes('mệt') || msg.includes('di chuyển')) {
      answer = `Các điểm trong lịch trình (${travelPlaces.map(t => t.name).join(', ')}) đều nằm khá gần nhau, mỗi chặng di chuyển khoảng 10-15 phút bằng xe máy/taxi và xen kẽ thời gian ăn uống nghỉ trưa nên không quá mệt. Nếu muốn nhẹ nhàng hơn, bạn có thể nhắn "Bớt 1 điểm cho đỡ mệt" để mình rút gọn ngay!`;
    } else if (msg.includes('giá') || msg.includes('tiền') || msg.includes('chi phí') || msg.includes('bao nhiêu')) {
      answer = `Tổng chi phí dự kiến cho lịch trình này khoảng ${estimatedTotalBudget} (đã bao gồm vé tham quan như ${travelPlaces[0]?.name || ''}: ${travelPlaces[0]?.estimatedCost || 'tùy điểm'} và các bữa ăn đặc sản). Nếu bạn muốn giảm ngân sách, hãy nhắn "Giảm chi phí tiết kiệm hơn" nhé!`;
    } else if (msg.includes('mặc gì') || msg.includes('trang phục') || msg.includes('thời tiết')) {
      answer = `Vì lịch trình có tham quan di tích văn hóa/tâm linh, bạn nên chọn trang phục lịch sự (qua gối, kín vai), mang giày đế mềm dễ đi bộ và một chiếc ô/nón nhẹ để thoải mái chụp ảnh ngoài trời.`;
    } else {
      answer += ' Bạn có thể yêu cầu cụ thể như: "Đổi bữa trưa sang đồ chay", "Thêm quán cà phê", "Bớt 1 điểm cho đỡ mệt", "Đi muộn hơn 1 tiếng" hoặc "Giảm chi phí tiết kiệm hơn" để mình chỉnh trực tiếp lịch trình nhé!';
    }

    return {
      source: 'smart-fallback',
      reply: answer,
      didUpdatePlan: false,
      updatedRecommendation: payload.currentRecommendation,
    };
  }

  /**
   * Tra cứu thông tin chi tiết về bất kỳ địa danh nào bằng Gemini AI (kèm dữ liệu dự phòng)
   */
  static async searchPlaceInfo(query: string): Promise<AiPlaceSearchResult> {
    const cleanQuery = String(query || '').trim();
    const geminiResult = await this.tryGeminiPlaceSearch(cleanQuery);
    if (geminiResult) {
      return geminiResult;
    }
    return this.buildPlaceSearchFallback(cleanQuery);
  }

  private static normalizeGlobalCoordinates(raw: any) {
    if (!raw || typeof raw !== 'object') return undefined;
    const lat = Number(raw.latitude);
    const lng = Number(raw.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return undefined;
    if (lat === 0 && lng === 0) return undefined;
    return { latitude: lat, longitude: lng };
  }

  private static async tryGeminiPlaceSearch(
    query: string
  ): Promise<AiPlaceSearchResult | null> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !query) return null;

    const prompt = [
      'Bạn là chuyên gia du lịch, địa lý, văn hóa và lịch sử am hiểu sâu sắc về các địa danh tại Việt Nam và trên thế giới.',
      `Người dùng đang tìm kiếm thông tin về địa danh: "${query}"`,
      '',
      'Hãy trả về ĐÚNG 1 JSON object hợp lệ (không bọc markdown ```json, không dùng ký tự ** hay # trong nội dung) theo đúng cấu trúc:',
      '{',
      '  "name": "Tên chính thức, đầy đủ của địa danh",',
      '  "location": "Địa chỉ cụ thể hoặc tỉnh/thành phố, quốc gia",',
      '  "region": "Tên tỉnh/thành phố ngắn gọn (ví dụ: Quảng Ninh, Lào Cai, Hà Nội, Kiên Giang...)",',
      '  "category": "Loại hình (ví dụ: Di sản Thiên nhiên UNESCO / Di tích lịch sử / Biển đảo / Phố cổ / Danh lam thắng cảnh)",',
      '  "summary": "Giới thiệu tổng quan hấp dẫn dài 2-3 câu bằng tiếng Việt",',
      '  "historyAndCulture": "Thông tin chiều sâu về lịch sử, kiến trúc hoặc bản sắc văn hóa (3-4 câu)",',
      '  "bestTimeToVisit": "Thời điểm/mùa hoặc khung giờ đẹp nhất để tham quan",',
      '  "openingHours": "Giờ mở cửa tham khảo (ví dụ: 07:30 - 17:30 hoặc Mở cửa cả ngày)",',
      '  "ticketPrice": "Giá vé tham khảo (ví dụ: Miễn phí hoặc 250.000đ - 300.000đ)",',
      '  "estimatedDuration": "Thời lượng gợi ý (ví dụ: 2 - 3 giờ hoặc 1 ngày)",',
      '  "highlights": ["Điểm nổi bật 1", "Điểm nổi bật 2", "Điểm nổi bật 3", "Điểm nổi bật 4"],',
      '  "mustTryFoods": [',
      '    { "name": "Tên món hoặc quán nổi tiếng gần đó", "dish": "Mô tả ngắn món đặc sản", "priceRange": "Khoảng giá tham khảo" }',
      '  ],',
      '  "travelTips": ["Kinh nghiệm thực tế 1", "Kinh nghiệm 2", "Kinh nghiệm 3"],',
      '  "coordinates": { "latitude": 20.9101, "longitude": 107.1839 }',
      '}',
      'Lưu ý: Cung cấp 2-3 món ăn/quán đặc sản gần địa danh trong mustTryFoods và tọa độ GPS chính xác nhất có thể.',
    ].join('\n');

    const candidateModels = Array.from(
      new Set([
        process.env.GEMINI_MODEL || 'gemini-2.5-flash',
        'gemini-2.5-flash',
        'gemini-2.0-flash',
      ])
    );

    for (const model of candidateModels) {
      try {
        const resp = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.4,
              responseMimeType: 'application/json',
            },
          },
          { timeout: 22000 }
        );

        const rawText: string =
          resp.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) continue;

        const parsed = JSON.parse(jsonMatch[0]);
        if (!parsed?.name || !parsed?.summary) continue;

        const mustTryFoods: PlaceSearchFoodSpot[] = Array.isArray(parsed.mustTryFoods)
          ? parsed.mustTryFoods.slice(0, 4).map((f: any) => ({
              name: String(f.name || 'Đặc sản địa phương'),
              dish: String(f.dish || 'Món ngon truyền thống nên thử'),
              priceRange: String(f.priceRange || '50.000đ - 150.000đ'),
            }))
          : [];

        return {
          source: 'ai',
          query,
          name: String(parsed.name),
          location: String(parsed.location || parsed.region || 'Việt Nam'),
          region: String(parsed.region || 'Việt Nam'),
          category: String(parsed.category || 'Địa danh du lịch'),
          summary: String(parsed.summary),
          historyAndCulture: String(
            parsed.historyAndCulture ||
              'Địa danh mang nhiều giá trị đặc sắc về cảnh quan và văn hóa bản địa.'
          ),
          bestTimeToVisit: String(parsed.bestTimeToVisit || 'Quanh năm, đẹp nhất buổi sáng sớm'),
          openingHours: String(parsed.openingHours || '07:00 - 18:00'),
          ticketPrice: String(parsed.ticketPrice || 'Tùy loại hình tham quan'),
          estimatedDuration: String(parsed.estimatedDuration || '2 - 3 giờ'),
          highlights: Array.isArray(parsed.highlights)
            ? parsed.highlights.slice(0, 4).map(String)
            : ['Cảnh quan nổi bật', 'Trải nghiệm văn hóa'],
          mustTryFoods,
          travelTips: Array.isArray(parsed.travelTips)
            ? parsed.travelTips.slice(0, 4).map(String)
            : ['Nên kiểm tra thời tiết trước khi đi và mang giày đế mềm.'],
          coordinates: this.normalizeGlobalCoordinates(parsed.coordinates),
        };
      } catch (err: any) {
        logger.error(
          `[RecommendationService.searchPlaceInfo] Lỗi gọi Gemini (${model}):`,
          err.response?.data?.error?.message || err.message
        );
      }
    }

    return null;
  }

  private static buildPlaceSearchFallback(query: string): AiPlaceSearchResult {
    const q = query.toLowerCase();

    const ENCYCLOPEDIA: Array<Omit<AiPlaceSearchResult, 'source' | 'query'> & { keywords: string[] }> = [
      {
        keywords: ['hạ long', 'ha long', 'vịnh hạ long'],
        name: 'Vịnh Hạ Long',
        location: 'TP. Hạ Long, tỉnh Quảng Ninh, Việt Nam',
        region: 'Quảng Ninh',
        category: 'Di sản Thiên nhiên Thế giới UNESCO',
        summary: 'Vịnh Hạ Long nổi tiếng toàn cầu với gần 2.000 hòn đảo đá vôi lớn nhỏ nhô lên từ làn nước xanh ngọc bích cùng hệ thống hang động thạch nhũ kỳ vĩ.',
        historyAndCulture: 'Được UNESCO hai lần công nhận là Di sản Thiên nhiên Thế giới về giá trị thẩm mỹ và địa chất - địa mạo. Nơi đây còn gắn liền với nền văn hóa khảo cổ Soi Nhụ, Cái Bèo và Hạ Long hàng nghìn năm tuổi.',
        bestTimeToVisit: 'Tháng 3 - tháng 5 và tháng 9 - tháng 11 (trời trong, ít bão)',
        openingHours: '07:00 - 18:00 (các tuyến tàu tham quan)',
        ticketPrice: '290.000đ/tuyến tham quan ban ngày (chưa gồm tàu)',
        estimatedDuration: '4 - 6 giờ hoặc ngủ đêm trên vịnh',
        highlights: ['Hang Sửng Sốt & Động Thiên Cung', 'Đảo Ti Tốp ngắm toàn cảnh vịnh', 'Chèo kayak tại Hang Luồn', 'Ngắm hoàng hôn trên du thuyền'],
        mustTryFoods: [
          { name: 'Chả mực giã tay Hạ Long', dish: 'Chả mực vàng giòn ăn kèm xôi trắng hoặc bánh cuốn chả mực', priceRange: '60.000đ - 120.000đ' },
          { name: 'Sữa chua trân châu Hạ Long', dish: 'Món tráng miệng mát lạnh nổi tiếng đất mỏ', priceRange: '25.000đ - 40.000đ' },
          { name: 'Bún bề bề hải sản', dish: 'Bún nước dùng hải sản ngọt thanh kèm bề bề, tôm và chả mực', priceRange: '55.000đ - 85.000đ' },
        ],
        travelTips: [
          'Nên đặt vé tàu từ Cảng tàu khách quốc tế Hạ Long hoặc Tuần Châu vào buổi sáng sớm.',
          'Mang theo kính râm, kem chống nắng và giày bám tốt nếu dự định leo đỉnh đảo Ti Tốp.',
        ],
        coordinates: { latitude: 20.9101, longitude: 107.1839 },
      },
      {
        keywords: ['sa pa', 'sapa', 'fansipan'],
        name: 'Sa Pa & Đỉnh Fansipan',
        location: 'Thị xã Sa Pa, tỉnh Lào Cai, Việt Nam',
        region: 'Lào Cai',
        category: 'Du lịch Núi cao & Văn hóa Bản địa',
        summary: 'Sa Pa là thị trấn trong mây nằm ở độ cao 1.600m nổi tiếng với ruộng bậc thang kỳ vĩ, khí hậu se lạnh quanh năm và nóc nhà Đông Dương Fansipan.',
        historyAndCulture: 'Vùng đất hội tụ bản sắc văn hóa đa dạng của các dân tộc H’Mông, Dao Đỏ, Tày, Giáy với chợ phiên, thổ cẩm thủ công và các bản làng cổ như Cát Cát, Tả Van.',
        bestTimeToVisit: 'Tháng 9 - 10 (mùa lúa chín) hoặc tháng 3 - 5 (mùa hoa và săn mây)',
        openingHours: 'Mở cửa cả ngày (Cáp treo Fansipan: 07:30 - 17:30)',
        ticketPrice: 'Bản Cát Cát ~150.000đ • Cáp treo Fansipan ~800.000đ',
        estimatedDuration: '2 ngày 1 đêm',
        highlights: ['Chinh phục đỉnh Fansipan 3.143m', 'Check-in Bản Cát Cát & Thung lũng Mường Hoa', 'Đèo Ô Quy Hồ săn mây', 'Nhà thờ Đá Sa Pa'],
        mustTryFoods: [
          { name: 'Lẩu cá tầm & cá hồi Sa Pa', dish: 'Cá nuôi suối lạnh thịt chắc, ăn nóng giữa tiết trời sương mù', priceRange: '200.000đ - 350.000đ/người' },
          { name: 'Đồ nướng chợ đêm Sa Pa', dish: 'Thịt xiên cải mèo, cơm lam, trứng nướng than hồng', priceRange: '80.000đ - 150.000đ' },
          { name: 'Thắng cố & lợn cắp nách', dish: 'Đặc sản truyền thống vùng cao Tây Bắc', priceRange: '120.000đ - 250.000đ' },
        ],
        travelTips: [
          'Luôn mang theo áo khoác ấm kể cả mùa hè vì nhiệt độ ban đêm và trên đỉnh Fansipan xuống thấp.',
          'Nên đi giày thể thao chống trượt khi khám phá bản làng và đường dốc.',
        ],
        coordinates: { latitude: 22.3364, longitude: 103.8438 },
      },
      {
        keywords: ['phú quốc', 'phu quoc'],
        name: 'Đảo Ngọc Phú Quốc',
        location: 'TP. Phú Quốc, tỉnh Kiên Giang, Việt Nam',
        region: 'Kiên Giang',
        category: 'Biển đảo & Nghỉ dưỡng',
        summary: 'Phú Quốc là hòn đảo lớn nhất Việt Nam với bãi cát trắng mịn, làn nước trong xanh, hoàng hôn rực rỡ và nhiều tổ hợp vui chơi đẳng cấp.',
        historyAndCulture: 'Nổi tiếng với làng nghề nước mắm truyền thống hàng trăm năm, vườn tiêu xanh ngát, Di tích Nhà tù Phú Quốc và văn hóa làng chài Hàm Ninh mộc mạc.',
        bestTimeToVisit: 'Tháng 11 - tháng 4 năm sau (mùa khô, biển êm, nắng đẹp)',
        openingHours: 'Mở cửa cả ngày',
        ticketPrice: 'Các bãi biển miễn phí • Tour 3-4 đảo từ 550.000đ',
        estimatedDuration: '2 - 3 ngày',
        highlights: ['Bãi Sao & Bãi Khem cát trắng', 'Cáp treo Hòn Thơm vượt biển', 'Ngắm hoàng hôn Thị trấn Hoàng Hôn & Cầu Hôn', 'Làng chài Hàm Ninh & Chợ đêm'],
        mustTryFoods: [
          { name: 'Bún quậy Kiến Xây', dish: 'Sợi bún tươi ép tại chỗ ăn cùng chả tôm, chả cá và nước chấm tự pha', priceRange: '50.000đ - 85.000đ' },
          { name: 'Gỏi cá trích Phú Quốc', dish: 'Cá trích tươi cuốn bánh tráng, dừa nạo và rau rừng chấm nước mắm nhĩ', priceRange: '150.000đ - 220.000đ' },
          { name: 'Ghẹ Hàm Ninh hấp', dish: 'Ghẹ tươi chắc thịt chấm muối tiêu chanh Phú Quốc', priceRange: '250.000đ - 450.000đ' },
        ],
        travelTips: [
          'Nên chia lịch trình theo khu vực Bắc Đảo và Nam Đảo để tiết kiệm thời gian di chuyển.',
          'Đừng bỏ lỡ khung giờ 17:15 - 18:00 để ngắm hoàng hôn đẹp nhất tại bờ Tây đảo.',
        ],
        coordinates: { latitude: 10.2899, longitude: 103.984 },
      },
      {
        keywords: ['bà nà', 'ba na', 'cầu vàng', 'cau vang'],
        name: 'Sun World Bà Nà Hills & Cầu Vàng',
        location: 'Hòa Ninh, Hòa Vang, TP. Đà Nẵng, Việt Nam',
        region: 'Đà Nẵng',
        category: 'Khu du lịch Núi & Kiến trúc',
        summary: 'Nằm trên đỉnh núi Chúa ở độ cao 1.487m, Bà Nà Hills nổi tiếng với khí hậu bốn mùa trong một ngày, Cầu Vàng nâng bởi đôi bàn tay khổng lồ và Làng Pháp cổ kính.',
        historyAndCulture: 'Được người Pháp phát hiện và xây dựng khu nghỉ dưỡng từ đầu thế kỷ XX với hầm rượu Debay cổ năm 1923, kết hợp cùng quần thể chùa Linh Ứng thanh tịnh trên đỉnh núi.',
        bestTimeToVisit: 'Tháng 3 - tháng 9 (trời quang, dễ chụp ảnh Cầu Vàng không bị mù dày)',
        openingHours: '07:00 - 22:00',
        ticketPrice: '900.000đ - 950.000đ (vé cáp treo khứ hồi)',
        estimatedDuration: '1 ngày (6 - 8 giờ)',
        highlights: ['Cầu Vàng biểu tượng', 'Làng Pháp & Vườn hoa Le Jardin D’Amour', 'Hầm rượu cổ Debay', 'Khu vui chơi trong nhà Fantasy Park'],
        mustTryFoods: [
          { name: 'Buffet nhà hàng Beer Plaza / Four Seasons', dish: 'Hơn 70 món Á - Âu và đặc sản miền Trung trên đỉnh núi', priceRange: '300.000đ - 380.000đ' },
          { name: 'Xúc xích nướng & bia thủ công Sun KraftBeer', dish: 'Thưởng thức tại quảng trường Nhật Thực', priceRange: '80.000đ - 150.000đ' },
        ],
        travelTips: [
          'Nên đi chuyến cáp treo sớm lúc 07:30 - 08:00 để chụp ảnh Cầu Vàng vắng người.',
          'Mang theo áo khoác mỏng vì trên đỉnh núi mát hơn trung tâm Đà Nẵng 7-8 độ C.',
        ],
        coordinates: { latitude: 15.9977, longitude: 107.9881 },
      },
      {
        keywords: ['phong nha', 'kẻ bàng', 'ke bang', 'sơn đoòng', 'son doong'],
        name: 'Vườn Quốc gia Phong Nha - Kẻ Bàng',
        location: 'Huyện Bố Trạch & Minh Hóa, tỉnh Quảng Bình, Việt Nam',
        region: 'Quảng Bình',
        category: 'Di sản Thiên nhiên Thế giới UNESCO',
        summary: 'Được mệnh danh là "Vương quốc hang động" với hàng trăm hang động kỳ vĩ như Động Phong Nha, Động Thiên Đường, Hang Tối và hang động lớn nhất thế giới Sơn Đoòng.',
        historyAndCulture: 'Kiến tạo địa chất karst cổ nhất châu Á với tuổi đời hơn 400 triệu năm, đồng thời từng là tuyến đường huyết mạch lịch sử trên đường Trường Sơn.',
        bestTimeToVisit: 'Tháng 3 - tháng 8 (mùa khô, thuận tiện đi thuyền vào động)',
        openingHours: '07:30 - 16:30',
        ticketPrice: 'Động Phong Nha 150.000đ • Động Thiên Đường 250.000đ',
        estimatedDuration: '1 - 2 ngày',
        highlights: ['Đi thuyền sông Son vào Động Phong Nha', 'Chiêm ngưỡng thạch nhũ Động Thiên Đường', 'Trải nghiệm đu zipline & tắm bùn Hang Tối', 'Suối Nước Moọc xanh ngọc'],
        mustTryFoods: [
          { name: 'Gà nướng chấm muối cheo Phong Nha', dish: 'Gà đồi nướng nguyên con ăn kèm xôi gấc và muối lá rừng', priceRange: '150.000đ - 250.000đ' },
          { name: 'Cháo canh Quảng Bình', dish: 'Sợi bánh canh dai mềm ăn kèm cá lóc, tôm và ram giòn', priceRange: '35.000đ - 50.000đ' },
        ],
        travelTips: [
          'Nên kết hợp tham quan Động Thiên Đường buổi sáng và Suối Nước Moọc hoặc Hang Tối buổi chiều.',
          'Mang đồ bơi và túi chống nước điện thoại nếu trải nghiệm Suối Nước Moọc.',
        ],
        coordinates: { latitude: 17.5906, longitude: 106.2833 },
      },
      {
        keywords: ['chùa hương', 'chua huong'],
        name: 'Quần thể Danh thắng Chùa Hương',
        location: 'Xã Hương Sơn, huyện Mỹ Đức, Hà Nội',
        region: 'Hà Nội',
        category: 'Di tích Lịch sử & Tâm linh',
        summary: 'Quần thể chùa, đền và hang động nổi tiếng bậc nhất miền Bắc, gây ấn tượng với hành trình đi đò trên dòng Suối Yến thơ mộng dẫn lên Động Hương Tích.',
        historyAndCulture: 'Động Hương Tích từng được Chúa Trịnh Sâm khắc chữ "Nam Thiên Đệ Nhất Động" năm 1770. Lễ hội Chùa Hương kéo dài từ mùng 6 tháng Giêng đến hết tháng 3 âm lịch.',
        bestTimeToVisit: 'Tháng 1 - tháng 3 âm lịch (mùa lễ hội) hoặc tháng 10 - 11 (mùa hoa súng Suối Yến)',
        openingHours: '06:00 - 18:00',
        ticketPrice: 'Vé thắng cảnh & đò ~205.000đ • Cáp treo khứ hồi ~220.000đ',
        estimatedDuration: '1 ngày',
        highlights: ['Đi đò dọc Suối Yến ngắm hoa súng', 'Động Hương Tích kỳ vĩ', 'Chùa Thiên Trù cổ kính', 'Cáp treo ngắm toàn cảnh núi Hương Sơn'],
        mustTryFoods: [
          { name: 'Rau sắng Chùa Hương', dish: 'Rau rừng đặc sản nấu canh ngọt thanh tự nhiên', priceRange: '60.000đ - 120.000đ' },
          { name: 'Bánh củ mài & chè lam', dish: 'Đặc sản dẻo thơm thường mua làm quà hành hương', priceRange: '30.000đ - 60.000đ' },
        ],
        travelTips: [
          'Nên mặc trang phục kín đáo, lịch sự và đi giày thể thao để leo bậc đá lên động.',
          'Đi vào ngày thường ngoài cao điểm cuối tuần sẽ thoáng đãng và dễ chụp ảnh Suối Yến.',
        ],
        coordinates: { latitude: 20.6169, longitude: 105.7478 },
      },
    ];

    const matchedEncyclopedia = ENCYCLOPEDIA.find(item =>
      item.keywords.some(kw => q.includes(kw))
    );
    if (matchedEncyclopedia) {
      const { keywords: _k, ...rest } = matchedEncyclopedia;
      return {
        source: 'smart-fallback',
        query,
        ...rest,
      };
    }

    // Kiểm tra khớp trong danh sách CURATED_TRAVEL_SPOTS có sẵn
    const matchedCurated = CURATED_TRAVEL_SPOTS.find(
      spot =>
        spot.name.toLowerCase().includes(q) ||
        q.includes(spot.name.toLowerCase()) ||
        spot.region.toLowerCase() === q
    );

    if (matchedCurated) {
      const nearbyFoods = CURATED_FOOD_SPOTS.filter(
        f => f.region.toLowerCase() === matchedCurated.region.toLowerCase()
      )
        .slice(0, 3)
        .map(f => ({
          name: f.name,
          dish: f.dishSpecialty,
          priceRange: f.priceRange,
        }));

      return {
        source: 'smart-fallback',
        query,
        name: matchedCurated.name,
        location: matchedCurated.address,
        region: matchedCurated.region,
        category: matchedCurated.category,
        summary: matchedCurated.reason,
        historyAndCulture: `${matchedCurated.name} là điểm đến tiêu biểu tại ${matchedCurated.region} thuộc nhóm ${matchedCurated.category.toLowerCase()}, rất được du khách yêu thích khi khám phá bản sắc địa phương.`,
        bestTimeToVisit: matchedCurated.bestTime,
        openingHours: matchedCurated.bestTime,
        ticketPrice: matchedCurated.estimatedCost,
        estimatedDuration: matchedCurated.estimatedDuration,
        highlights: matchedCurated.highlights,
        mustTryFoods: nearbyFoods,
        travelTips: [
          `Khung giờ đẹp nhất để ghé ${matchedCurated.name} là ${matchedCurated.bestTime}.`,
          'Bạn có thể bấm "Lập lịch trình du lịch & ăn uống tại đây" để tự động ghép thêm quán ngon xung quanh.',
        ],
        coordinates: matchedCurated.coordinates,
      };
    }

    // Fallback tổng quát nếu chưa kết nối được AI cho địa danh bất kỳ
    return {
      source: 'smart-fallback',
      query,
      name: query,
      location: 'Việt Nam / Điểm đến tra cứu',
      region: query,
      category: 'Địa danh du lịch & văn hóa',
      summary: `Thông tin tổng hợp nhanh cho địa danh "${query}". Khi máy chủ kết nối internet, Trợ lý AI sẽ tự động tra cứu chi tiết lịch sử, giá vé, tọa độ GPS và đặc sản mới nhất của địa danh này.`,
      historyAndCulture: `Mỗi địa danh như "${query}" đều gắn liền với cảnh quan tự nhiên, câu chuyện lịch sử và ẩm thực đặc trưng của người dân bản địa.`,
      bestTimeToVisit: 'Buổi sáng sớm (07:30 - 10:30) hoặc chiều mát (15:30 - 17:30)',
      openingHours: '07:30 - 17:30 (tham khảo)',
      ticketPrice: 'Đang cập nhật theo từng điểm tham quan',
      estimatedDuration: '2 - 3 giờ',
      highlights: [
        'Khám phá cảnh quan & văn hóa bản địa',
        'Thưởng thức ẩm thực địa phương quanh khu vực',
        'Có thể hỏi thêm AI chi tiết bên dưới',
      ],
      mustTryFoods: [
        {
          name: `Đặc sản địa phương khu vực ${query}`,
          dish: 'Nên ưu tiên các quán ăn lâu năm được người dân bản địa gợi ý',
          priceRange: '40.000đ - 150.000đ',
        },
      ],
      travelTips: [
        'Đảm bảo máy chủ đang chạy và có kết nối mạng để Trợ lý AI tra cứu thông tin thời gian thực cho bất kỳ địa danh nào.',
        'Bạn có thể bấm "Lập lịch trình tại đây" để tạo lịch trình du lịch và ăn uống chi tiết.',
      ],
    };
  }
}
