/**
 * Định nghĩa Địa điểm Di tích / Bảo tàng / Không gian văn hóa
 */
export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface SiteReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  label?: string;
  comment: string;
}

export interface HeritageSite {
  id: string;
  name: string;                // Tên di tích (vd: Bảo tàng Lịch sử Quốc gia)
  address: string;             // Địa chỉ chi tiết
  coordinates: GeoCoordinates; // Tọa độ hiển thị Marker trên React Native Maps
  description: string;         // Tóm tắt di tích
  coverImage: string;          // Ảnh đại diện
  gallery?: string[];          // Thư viện ảnh
  openingHours?: string;       // Giờ mở cửa (vd: 08:00 - 17:00)
  ticketPrice?: string;        // Giá vé tham quan (vd: ₫ 70,000 hoặc Miễn phí)
  region?: string;             // Khu vực / Tỉnh thành (vd: Hà Nội, Huế, Ninh Bình)
  category?: string;           // Phân loại (vd: Di tích lịch sử, Bảo tàng)
  rating?: number;             // Điểm đánh giá (vd: 4.8)
  reviewCount?: number;        // Số lượt đánh giá
  estimatedDuration?: string;  // Thời lượng tham quan gợi ý (vd: 90 phút)
  highlights?: string[];       // Thẻ nổi bật (vd: ['Mở cửa hôm nay', 'Có Audio Guide'])
  discountNote?: string;       // Ghi chú ưu đãi (vd: Giảm 50% HSSV)
  architectureNote?: string;   // Giá trị lịch sử & kiến trúc chi tiết
  interestingFacts?: string[]; // Những điều thú vị, nổi bật tại địa điểm
  reviews?: SiteReview[];      // Đánh giá từ khách tham quan
  phone?: string;
  featuredArtifactIds?: string[]; // Danh sách ID hiện vật tiêu biểu tại di tích
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateHeritageSiteDTO extends Omit<HeritageSite, 'id' | 'createdAt' | 'updatedAt'> {}
export interface UpdateHeritageSiteDTO extends Partial<CreateHeritageSiteDTO> {}
