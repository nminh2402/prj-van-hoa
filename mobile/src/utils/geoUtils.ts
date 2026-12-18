import { GeoCoordinates } from '@prj-van-hoa/shared';

/**
 * Tính khoảng cách đường chim bay giữa 2 điểm tọa độ (công thức Haversine) - đơn vị km
 */
export const calculateDistanceKm = (pointA: GeoCoordinates, pointB: GeoCoordinates): number => {
  const R = 6371; // Bán kính Trái Đất (km)
  const dLat = deg2rad(pointB.latitude - pointA.latitude);
  const dLon = deg2rad(pointB.longitude - pointA.longitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(pointA.latitude)) *
      Math.cos(deg2rad(pointB.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // Làm tròn 1 chữ số thập phân
};

const deg2rad = (deg: number): number => {
  return deg * (Math.PI / 180);
};

const REGION_COORDINATES_MAP: Array<{ keys: string[]; coords: GeoCoordinates }> = [
  { keys: ['hà nội', 'ha noi', 'hanoi', 'hoàn kiếm', 'chùa hương'], coords: { latitude: 21.0285, longitude: 105.8542 } },
  { keys: ['ninh bình', 'ninh binh', 'tràng an', 'hoa lư', 'tam cốc'], coords: { latitude: 20.2506, longitude: 105.9745 } },
  { keys: ['huế', 'hue', 'thừa thiên'], coords: { latitude: 16.4637, longitude: 107.5909 } },
  { keys: ['hội an', 'hoi an', 'quảng nam'], coords: { latitude: 15.8801, longitude: 108.338 } },
  { keys: ['đà nẵng', 'da nang', 'bà nà', 'sơn trà', 'ngũ hành sơn'], coords: { latitude: 16.0544, longitude: 108.2022 } },
  { keys: ['tp.hcm', 'tphcm', 'hồ chí minh', 'ho chi minh', 'sài gòn', 'sai gon'], coords: { latitude: 10.7769, longitude: 106.7009 } },
  { keys: ['đà lạt', 'da lat', 'lâm đồng'], coords: { latitude: 11.9404, longitude: 108.4583 } },
  { keys: ['hạ long', 'ha long', 'quảng ninh'], coords: { latitude: 20.9101, longitude: 107.1839 } },
  { keys: ['sa pa', 'sapa', 'lào cai', 'fansipan'], coords: { latitude: 22.3364, longitude: 103.8438 } },
  { keys: ['phú quốc', 'phu quoc', 'kiên giang'], coords: { latitude: 10.2899, longitude: 103.984 } },
  { keys: ['phong nha', 'kẻ bàng', 'quảng bình'], coords: { latitude: 17.5906, longitude: 106.2833 } },
  { keys: ['nha trang', 'khánh hòa'], coords: { latitude: 12.2388, longitude: 109.1967 } },
  { keys: ['vũng tàu', 'vung tau', 'bà rịa'], coords: { latitude: 10.346, longitude: 107.0843 } },
  { keys: ['cần thơ', 'can tho'], coords: { latitude: 10.0452, longitude: 105.7469 } },
  { keys: ['quy nhơn', 'quy nhon', 'bình định'], coords: { latitude: 13.782, longitude: 109.2197 } },
  { keys: ['phú yên', 'phu yen', 'tuy hòa'], coords: { latitude: 13.0955, longitude: 109.3209 } },
  { keys: ['hà giang', 'ha giang', 'đồng văn'], coords: { latitude: 22.8233, longitude: 104.9836 } },
  { keys: ['mộc châu', 'moc chau', 'sơn la'], coords: { latitude: 20.8473, longitude: 104.6406 } },
  { keys: ['mũi né', 'mui ne', 'phan thiết', 'bình thuận'], coords: { latitude: 10.9332, longitude: 108.2872 } },
  { keys: ['côn đảo', 'con dao'], coords: { latitude: 8.6833, longitude: 106.6064 } },
  { keys: ['hải phòng', 'hai phong', 'cát bà', 'cat ba'], coords: { latitude: 20.8449, longitude: 106.6881 } },
];

/**
 * Tra cứu tọa độ trung tâm mặc định của một tỉnh/thành hoặc địa danh nổi tiếng
 */
export const getRegionDefaultCoordinates = (region?: string): GeoCoordinates | undefined => {
  if (!region) return undefined;
  const lower = region.toLowerCase();
  const matched = REGION_COORDINATES_MAP.find(item =>
    item.keys.some(k => lower.includes(k))
  );
  return matched?.coords;
};
