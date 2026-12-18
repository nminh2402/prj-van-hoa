import {
  AiPlaceSearchResult,
  BudgetLevel,
  CompanionType,
  RecommendationTimelineItem,
  RecommendedFoodPlace,
  RecommendedTravelPlace,
  RefineRecommendationRequest,
  RefineRecommendationResponse,
  TravelRecommendationRequest,
  TravelRecommendationResponse,
  TripDurationType,
} from '@prj-van-hoa/shared';

interface LocalTravelItem extends RecommendedTravelPlace {
  tags: string[];
  budgetLevels: BudgetLevel[];
  companions: CompanionType[];
}

interface LocalFoodItem extends RecommendedFoodPlace {
  budgetLevels: BudgetLevel[];
  companions: CompanionType[];
}

const LOCAL_TRAVEL_SPOTS: LocalTravelItem[] = [
  {
    id: 'off-t-hn-1',
    name: 'Văn Miếu - Quốc Tử Giám',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    estimatedCost: '70.000đ',
    bestTime: '08:00 - 10:30',
    estimatedDuration: '90 phút',
    reason: 'Không gian cổ kính, rợp bóng cây xanh và lưu giữ 82 Bia Tiến sĩ Di sản Tư liệu Thế giới.',
    highlights: ['Di sản văn hóa', 'Chụp ảnh cổ phục', 'Phù hợp gia đình'],
    coordinates: { latitude: 21.0285, longitude: 105.8355 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình', 'yên tĩnh'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-hn-2',
    name: 'Hồ Hoàn Kiếm & Phố cổ Hà Nội',
    region: 'Hà Nội',
    category: 'Phố cổ & Cảnh quan',
    address: 'Quận Hoàn Kiếm, Hà Nội',
    estimatedCost: 'Miễn phí',
    bestTime: '15:30 - 20:00',
    estimatedDuration: '2 giờ',
    reason: 'Dạo bộ quanh hồ, chụp ảnh Tháp Rùa và ghé ngay hàng loạt quán đặc sản phố cổ xung quanh.',
    highlights: ['Miễn phí', 'Đi bộ thư giãn', 'Thiên đường ẩm thực'],
    coordinates: { latitude: 21.0288, longitude: 105.8525 },
    tags: ['phố cổ', 'chụp ảnh', 'thư giãn', 'ẩm thực', 'cặp đôi', 'nhóm bạn'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-hn-3',
    name: 'Chùa Trấn Quốc & Hồ Tây',
    region: 'Hà Nội',
    category: 'Tâm linh & Thiên nhiên',
    address: 'Đường Thanh Niên, Tây Hồ, Hà Nội',
    estimatedCost: 'Miễn phí',
    bestTime: '16:30 - 18:00',
    estimatedDuration: '75 phút',
    reason: 'Ngôi chùa cổ nhất Hà Nội bên mặt hồ lộng gió, cực đẹp khi ngắm hoàng hôn Hồ Tây.',
    highlights: ['Ngắm hoàng hôn', 'Miễn phí', 'Thanh tịnh'],
    coordinates: { latitude: 21.0478, longitude: 105.8369 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'yên tĩnh', 'cặp đôi'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Gia đình'],
  },
  {
    id: 'off-t-hn-4',
    name: 'Làng gốm cổ Bát Tràng',
    region: 'Hà Nội',
    category: 'Làng nghề bản địa',
    address: 'Xã Bát Tràng, Gia Lâm, Hà Nội',
    estimatedCost: '60.000đ - 150.000đ',
    bestTime: '09:00 - 15:00',
    estimatedDuration: '3 giờ',
    reason: 'Tự tay vuốt gốm, khám phá Bảo tàng Gốm kiến trúc bàn xoay độc đáo, rất hợp đi gia đình và nhóm bạn.',
    highlights: ['Tự làm gốm', 'Bảo tàng đẹp', 'Trải nghiệm bản địa'],
    coordinates: { latitude: 20.9776, longitude: 105.9154 },
    tags: ['bản địa', 'trải nghiệm', 'gia đình', 'nhóm bạn', 'chụp ảnh'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-nb-1',
    name: 'Quần thể Danh thắng Tràng An',
    region: 'Ninh Bình',
    category: 'Di sản Thiên nhiên',
    address: 'Tràng An, Hoa Lư, Ninh Bình',
    estimatedCost: '250.000đ',
    bestTime: '07:30 - 11:00',
    estimatedDuration: '3 giờ',
    reason: 'Du thuyền xuyên hang động giữa núi đá vôi trùng điệp và làn nước xanh ngọc.',
    highlights: ['Đi thuyền xuyên hang', 'Di sản UNESCO', 'Cảnh sắc hùng vĩ'],
    coordinates: { latitude: 20.2506, longitude: 105.9375 },
    tags: ['thiên nhiên', 'thư giãn', 'chụp ảnh', 'gia đình', 'văn hóa'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-nb-2',
    name: 'Hang Múa (Đỉnh Ngọa Long)',
    region: 'Ninh Bình',
    category: 'Cảnh quan & Check-in',
    address: 'Ninh Xuân, Hoa Lư, Ninh Bình',
    estimatedCost: '100.000đ',
    bestTime: '15:30 - 17:30',
    estimatedDuration: '90 phút',
    reason: 'Ngắm trọn thung lũng Tam Cốc và dòng sông Ngô Đồng từ đỉnh núi đá tuyệt đẹp.',
    highlights: ['View toàn cảnh', 'Săn hoàng hôn', 'Check-in đẹp'],
    coordinates: { latitude: 20.2323, longitude: 105.9372 },
    tags: ['chụp ảnh', 'thiên nhiên', 'nhóm bạn', 'cặp đôi'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn'],
  },
  {
    id: 'off-t-hue-1',
    name: 'Đại Nội Huế (Hoàng Thành)',
    region: 'Huế',
    category: 'Di sản UNESCO',
    address: 'Đường 23/8, Thuận Hòa, TP. Huế',
    estimatedCost: '200.000đ',
    bestTime: '07:30 - 10:30',
    estimatedDuration: '2.5 giờ',
    reason: 'Khám phá kiến trúc cung đình triều Nguyễn tại Ngọ Môn, Điện Thái Hòa và chụp ảnh áo dài.',
    highlights: ['Di sản Thế giới', 'Kiến trúc cung đình', 'Lịch sử đặc sắc'],
    coordinates: { latitude: 16.4698, longitude: 107.5784 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-hue-2',
    name: 'Chùa Thiên Mụ & Sông Hương',
    region: 'Huế',
    category: 'Tâm linh & Cảnh quan',
    address: 'Hương Long, TP. Huế',
    estimatedCost: 'Miễn phí',
    bestTime: '16:00 - 17:45',
    estimatedDuration: '60 phút',
    reason: 'Không gian bình yên bên bờ sông Hương thơ mộng, mang đậm chất trầm mặc xứ Huế.',
    highlights: ['Miễn phí', 'Tháp Phước Duyên', 'Ngắm hoàng hôn'],
    coordinates: { latitude: 16.4535, longitude: 107.5449 },
    tags: ['thiên nhiên', 'thư giãn', 'văn hóa', 'yên tĩnh', 'cặp đôi'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-ha-1',
    name: 'Phố cổ Hội An & Chùa Cầu',
    region: 'Hội An',
    category: 'Phố cổ Di sản',
    address: 'Phường Minh An, TP. Hội An',
    estimatedCost: '80.000đ',
    bestTime: '16:00 - 21:00',
    estimatedDuration: '3 giờ',
    reason: 'Phố tường vàng rêu phong, rực rỡ đèn lồng và thả hoa đăng sông Hoài về đêm.',
    highlights: ['Đèn lồng về đêm', 'Thả hoa đăng', 'Kiến trúc cổ'],
    coordinates: { latitude: 15.8771, longitude: 108.3263 },
    tags: ['phố cổ', 'văn hóa', 'chụp ảnh', 'cặp đôi', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-ha-2',
    name: 'Rừng dừa Bảy Mẫu',
    region: 'Hội An',
    category: 'Sinh thái & Bản địa',
    address: 'Xã Cẩm Thanh, TP. Hội An',
    estimatedCost: '150.000đ',
    bestTime: '08:30 - 11:00',
    estimatedDuration: '90 phút',
    reason: 'Ngồi thuyền thúng xuyên rừng dừa nước xanh mát, trải nghiệm bản địa cực vui cho gia đình và nhóm bạn.',
    highlights: ['Thuyền thúng', 'Thiên nhiên mát mẻ', 'Vui nhộn'],
    coordinates: { latitude: 15.8749, longitude: 108.3748 },
    tags: ['thiên nhiên', 'bản địa', 'gia đình', 'nhóm bạn'],
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-dn-1',
    name: 'Ngũ Hành Sơn & Bán đảo Sơn Trà',
    region: 'Đà Nẵng',
    category: 'Di tích & Thiên nhiên',
    address: 'Ngũ Hành Sơn & Sơn Trà, Đà Nẵng',
    estimatedCost: '40.000đ',
    bestTime: '08:00 - 17:00',
    estimatedDuration: '2.5 giờ',
    reason: 'Kết hợp hang động kỳ bí và cung đường biển Sơn Trà ngắm toàn cảnh vịnh Đà Nẵng.',
    highlights: ['Động Huyền Không', 'Chùa Linh Ứng', 'View biển đẹp'],
    coordinates: { latitude: 16.0024, longitude: 108.2636 },
    tags: ['văn hóa', 'thiên nhiên', 'chụp ảnh', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-hcm-1',
    name: 'Dinh Độc Lập & Bưu điện Thành phố',
    region: 'TP.HCM',
    category: 'Di tích & Kiến trúc',
    address: '135 Nam Kỳ Khởi Nghĩa, Quận 1, TP.HCM',
    estimatedCost: '65.000đ',
    bestTime: '08:30 - 11:30',
    estimatedDuration: '2 giờ',
    reason: 'Cụm di tích lịch sử - kiến trúc biểu tượng ngay trung tâm Quận 1, gần Đường Sách.',
    highlights: ['Di tích lịch sử', 'Kiến trúc Đông Dương', 'Trung tâm Q1'],
    coordinates: { latitude: 10.7769, longitude: 106.6953 },
    tags: ['văn hóa', 'lịch sử', 'chụp ảnh', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-t-dl-1',
    name: 'Ga Đà Lạt & Hồ Xuân Hương',
    region: 'Đà Lạt',
    category: 'Kiến trúc cổ & Thiên nhiên',
    address: '01 Quang Trung, Phường 10, TP. Đà Lạt',
    estimatedCost: '50.000đ',
    bestTime: '08:00 - 10:30',
    estimatedDuration: '2 giờ',
    reason: 'Kiến trúc nhà ga cổ đậm chất vintage kết hợp dạo quanh hồ trong tiết trời se lạnh.',
    highlights: ['Check-in vintage', 'Khí hậu mát mẻ', 'Thư giãn'],
    coordinates: { latitude: 11.9422, longitude: 108.4547 },
    tags: ['chụp ảnh', 'thiên nhiên', 'thư giãn', 'cặp đôi', 'gia đình'],
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
];

const LOCAL_FOOD_SPOTS: LocalFoodItem[] = [
  {
    id: 'off-f-hn-1',
    name: 'Phở Gia Truyền Bát Đàn',
    region: 'Hà Nội',
    dishSpecialty: 'Phở bò tái nạm nước dùng ninh xương đậm vị',
    mealType: 'Sáng',
    address: '49 Bát Đàn, Hoàn Kiếm, Hà Nội',
    priceRange: '55.000đ - 70.000đ',
    openingHours: '06:00 - 10:00 & 18:00 - 20:30',
    reason: 'Hương vị phở Hà Nội cổ truyền nổi tiếng lâu năm ngay trung tâm phố cổ.',
    tags: ['Đặc sản địa phương', 'Ẩm thực đường phố'],
    coordinates: { latitude: 21.0332, longitude: 105.8469 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-hn-2',
    name: 'Bún Chả Đắc Kim Hàng Mành',
    region: 'Hà Nội',
    dishSpecialty: 'Bún chả nướng than hoa kèm nem cua bể giòn rụm',
    mealType: 'Trưa',
    address: '1 Hàng Mành, Hoàn Kiếm, Hà Nội',
    priceRange: '70.000đ - 110.000đ',
    openingHours: '09:00 - 21:00',
    reason: 'Rất gần các điểm tham quan khu Hoàn Kiếm, suất ăn đầy đặn thơm nức.',
    tags: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
    coordinates: { latitude: 21.0319, longitude: 105.8477 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-hn-3',
    name: 'Cà Phê Giảng (Cà phê trứng)',
    region: 'Hà Nội',
    dishSpecialty: 'Cà phê trứng nóng/đá béo mịn thơm ngậy',
    mealType: 'Cà phê',
    address: '39 Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội',
    priceRange: '35.000đ - 55.000đ',
    openingHours: '07:00 - 22:00',
    reason: 'Quán cà phê trứng huyền thoại của Hà Nội, không gian phố cổ ấm cúng.',
    tags: ['Cà phê không gian cổ', 'Đặc sản địa phương'],
    coordinates: { latitude: 21.0338, longitude: 105.8542 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-nb-1',
    name: 'Nhà hàng Đức Dê Ninh Bình',
    region: 'Ninh Bình',
    dishSpecialty: 'Dê tái chanh, dê nướng tảng & cơm cháy ruốc',
    mealType: 'Trưa',
    address: '29 Đoàn Kết, TP. Ninh Bình',
    priceRange: '150.000đ - 250.000đ',
    openingHours: '09:00 - 22:00',
    reason: 'Đặc sản dê núi Ninh Bình chuẩn vị, không gian rộng rãi hợp gia đình và nhóm bạn.',
    tags: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
    coordinates: { latitude: 20.2412, longitude: 105.9746 },
    budgetLevels: ['Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-hue-1',
    name: 'Bún Bò Huế Bà Tuyết',
    region: 'Huế',
    dishSpecialty: 'Bún bò Huế chuẩn vị mắm ruốc, chả cua & giò heo',
    mealType: 'Sáng',
    address: '47 Nguyễn Công Trứ, TP. Huế',
    priceRange: '40.000đ - 60.000đ',
    openingHours: '06:00 - 11:00',
    reason: 'Nước dùng đậm đà đúng điệu Cố đô, giá bình dân.',
    tags: ['Đặc sản địa phương', 'Ẩm thực đường phố'],
    coordinates: { latitude: 16.4692, longitude: 107.5955 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-hue-2',
    name: 'Cà Phê Muối 142 Đặng Thái Thân',
    region: 'Huế',
    dishSpecialty: 'Cà phê muối nguyên bản xứ Huế',
    mealType: 'Cà phê',
    address: '142 Đặng Thái Thân, TP. Huế',
    priceRange: '20.000đ - 35.000đ',
    openingHours: '06:30 - 22:00',
    reason: 'Quán gốc tạo nên món cà phê muối nổi tiếng, ngay gần Đại Nội.',
    tags: ['Cà phê không gian cổ', 'Đặc sản địa phương'],
    coordinates: { latitude: 16.4731, longitude: 107.5736 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-ha-1',
    name: 'Cơm Gà Bà Buội & Cao Lầu Phố Cổ',
    region: 'Hội An',
    dishSpecialty: 'Cơm gà xé trộn rau răm & Cao lầu thịt xá xíu',
    mealType: 'Trưa',
    address: '22 Phan Chu Trinh, Minh An, Hội An',
    priceRange: '45.000đ - 70.000đ',
    openingHours: '10:30 - 20:00',
    reason: 'Hương vị đặc sản Hội An lâu đời, thuận tiện ngay trong phố cổ.',
    tags: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
    coordinates: { latitude: 15.8788, longitude: 108.3274 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-dn-1',
    name: 'Mì Quảng Bà Mua',
    region: 'Đà Nẵng',
    dishSpecialty: 'Mì Quảng tôm thịt, mì gà ta ăn kèm bánh tráng mè',
    mealType: 'Trưa',
    address: '19 Trần Bình Trọng, Hải Châu, Đà Nẵng',
    priceRange: '45.000đ - 65.000đ',
    openingHours: '06:30 - 21:30',
    reason: 'Đặc sản miền Trung đậm đà, sạch sẽ và gần trung tâm.',
    tags: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
    coordinates: { latitude: 16.0685, longitude: 108.2194 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-hcm-1',
    name: 'Cơm Tấm Ba Ghiền & Cà Phê Vợt Cheo Leo',
    region: 'TP.HCM',
    dishSpecialty: 'Cơm tấm sườn nướng & cà phê vợt Sài Gòn xưa',
    mealType: 'Trưa',
    address: '84 Đặng Văn Ngữ, Phú Nhuận, TP.HCM',
    priceRange: '60.000đ - 120.000đ',
    openingHours: '07:30 - 20:30',
    reason: 'Trải nghiệm ẩm thực đặc trưng Sài Gòn được Michelin Bib Gourmand ghi nhận.',
    tags: ['Đặc sản địa phương', 'Ẩm thực đường phố'],
    coordinates: { latitude: 10.7932, longitude: 106.6708 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Đi một mình', 'Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
  {
    id: 'off-f-dl-1',
    name: 'Lẩu Gà Lá É Tao Ngộ',
    region: 'Đà Lạt',
    dishSpecialty: 'Lẩu gà ta lá é măng tươi ấm nóng',
    mealType: 'Tối',
    address: '05 Đường 3/4, Phường 3, TP. Đà Lạt',
    priceRange: '120.000đ - 180.000đ',
    openingHours: '08:00 - 22:00',
    reason: 'Cực kỳ hợp tiết trời se lạnh Đà Lạt cùng nhóm bạn hoặc gia đình.',
    tags: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
    coordinates: { latitude: 11.9301, longitude: 108.4472 },
    budgetLevels: ['Tiết kiệm', 'Trung bình', 'Thoải mái'],
    companions: ['Cặp đôi', 'Nhóm bạn', 'Gia đình'],
  },
];

function estimateBudget(budget: BudgetLevel, duration: TripDurationType): string {
  const mul = duration === 'Nửa ngày' ? 0.6 : duration === '2 ngày 1 đêm' ? 2.2 : 1;
  const map: Record<BudgetLevel, [number, number]> = {
    'Tiết kiệm': [180, 320],
    'Trung bình': [350, 650],
    'Thoải mái': [700, 1250],
  };
  const [a, b] = map[budget] || map['Trung bình'];
  return `${Math.round((a * mul) / 10) * 10}.000đ - ${Math.round((b * mul) / 10) * 10}.000đ / người`;
}

export function generateOfflineRecommendations(
  req: TravelRecommendationRequest
): TravelRecommendationResponse {
  const targetRegion = req.region.toLowerCase();
  const noteLower = (req.note || '').toLowerCase();
  const keywords = [...req.interests, ...req.foodPreferences, noteLower]
    .join(' ')
    .toLowerCase()
    .split(/[\s,\-/&]+/)
    .filter(w => w.length >= 2);

  const rawTravels =
    req.region === 'Tất cả'
      ? LOCAL_TRAVEL_SPOTS
      : LOCAL_TRAVEL_SPOTS.filter(t => t.region.toLowerCase() === targetRegion);
  const travelPool = rawTravels.length ? rawTravels : LOCAL_TRAVEL_SPOTS;

  const travels = [...travelPool]
    .sort((a, b) => {
      const scoreItem = (item: LocalTravelItem) => {
        let s = 0;
        if (item.budgetLevels.includes(req.budget)) s += 2;
        if (item.companions.includes(req.companion)) s += 2;
        const text = `${item.name} ${item.category} ${item.reason} ${item.tags.join(' ')}`.toLowerCase();
        for (const k of keywords) {
          if (text.includes(k)) s += 3;
        }
        return s;
      };
      return scoreItem(b) - scoreItem(a);
    })
    .slice(0, req.duration === 'Nửa ngày' ? 2 : 3);

  const rawFoods =
    req.region === 'Tất cả'
      ? LOCAL_FOOD_SPOTS
      : LOCAL_FOOD_SPOTS.filter(f => f.region.toLowerCase() === targetRegion);
  const foodPool = rawFoods.length ? rawFoods : LOCAL_FOOD_SPOTS;

  const foods = [...foodPool]
    .sort((a, b) => {
      const scoreItem = (item: LocalFoodItem) => {
        let s = 0;
        if (item.budgetLevels.includes(req.budget)) s += 2;
        if (item.companions.includes(req.companion)) s += 2;
        const text = `${item.name} ${item.dishSpecialty} ${item.tags.join(' ')}`.toLowerCase();
        for (const k of keywords) {
          if (text.includes(k)) s += 3;
        }
        return s;
      };
      return scoreItem(b) - scoreItem(a);
    })
    .slice(0, req.duration === 'Nửa ngày' ? 2 : 3);

  const timeline: RecommendationTimelineItem[] = [];
  if (foods[0]?.mealType === 'Sáng') {
    timeline.push({
      time: '07:30',
      type: 'food',
      title: foods[0].name,
      activity: `Ăn sáng: ${foods[0].dishSpecialty}`,
      estimatedCost: foods[0].priceRange,
    });
  }
  if (travels[0]) {
    timeline.push({
      time: '08:30',
      type: 'travel',
      title: travels[0].name,
      activity: `Tham quan ${travels[0].category.toLowerCase()} (${travels[0].estimatedDuration})`,
      estimatedCost: travels[0].estimatedCost,
    });
  }
  const lunch = foods.find(f => f.mealType === 'Trưa') || foods[0];
  if (lunch) {
    timeline.push({
      time: '12:00',
      type: 'food',
      title: lunch.name,
      activity: `Ăn trưa: ${lunch.dishSpecialty}`,
      estimatedCost: lunch.priceRange,
    });
  }
  if (travels[1]) {
    timeline.push({
      time: '14:30',
      type: 'travel',
      title: travels[1].name,
      activity: `Khám phá buổi chiều (${travels[1].estimatedDuration})`,
      estimatedCost: travels[1].estimatedCost,
    });
  }
  const cafe = foods.find(f => f.mealType === 'Cà phê' || f.mealType === 'Tối');
  if (cafe && cafe.id !== lunch?.id) {
    timeline.push({
      time: cafe.mealType === 'Tối' ? '18:30' : '16:30',
      type: 'food',
      title: cafe.name,
      activity: `Thưởng thức ${cafe.dishSpecialty}`,
      estimatedCost: cafe.priceRange,
    });
  }

  return {
    source: 'smart-fallback',
    summary: `Gợi ý nhanh hành trình ${req.duration.toLowerCase()} tại ${req.region} dành cho ${req.companion.toLowerCase()} với ngân sách ${req.budget.toLowerCase()}.`,
    estimatedTotalBudget: estimateBudget(req.budget, req.duration),
    travelPlaces: travels,
    foodPlaces: foods,
    suggestedTimeline: timeline,
    tips: [
      'Kết nối máy chủ AI để nhận thêm gợi ý chuyên sâu theo từng câu mô tả tự do của bạn.',
      'Nên đi tham quan vào khung giờ sáng sớm hoặc chiều muộn để tránh nắng và chụp ảnh đẹp hơn.',
    ],
  };
}

function buildOfflineTimeline(
  travels: RecommendedTravelPlace[],
  foods: RecommendedFoodPlace[],
  shiftMinutes = 0
): RecommendationTimelineItem[] {
  const shiftTime = (time: string) => {
    const m = time.match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return time;
    const total = Math.max(
      6 * 60,
      Math.min(22 * 60, parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + shiftMinutes)
    );
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  };

  const timeline: RecommendationTimelineItem[] = [];
  const breakfast = foods.find(f => f.mealType === 'Sáng');
  const lunch = foods.find(f => f.mealType === 'Trưa') || foods[0];
  const cafe = foods.find(f => f.mealType === 'Cà phê' || f.mealType === 'Chiều / Ăn vặt');
  const dinner = foods.find(f => f.mealType === 'Tối');

  if (breakfast) {
    timeline.push({
      time: shiftTime('07:30'),
      type: 'food',
      title: breakfast.name,
      activity: `Ăn sáng: ${breakfast.dishSpecialty}`,
      estimatedCost: breakfast.priceRange,
    });
  }
  if (travels[0]) {
    timeline.push({
      time: shiftTime('08:30'),
      type: 'travel',
      title: travels[0].name,
      activity: `Tham quan ${travels[0].category.toLowerCase()} (${travels[0].estimatedDuration})`,
      estimatedCost: travels[0].estimatedCost,
    });
  }
  if (lunch && lunch.id !== breakfast?.id) {
    timeline.push({
      time: shiftTime('12:00'),
      type: 'food',
      title: lunch.name,
      activity: `Ăn trưa: ${lunch.dishSpecialty}`,
      estimatedCost: lunch.priceRange,
    });
  }
  if (cafe && cafe.id !== lunch?.id) {
    timeline.push({
      time: shiftTime('14:00'),
      type: 'food',
      title: cafe.name,
      activity: `Nghỉ chân thưởng thức ${cafe.dishSpecialty}`,
      estimatedCost: cafe.priceRange,
    });
  }
  if (travels[1]) {
    timeline.push({
      time: shiftTime('15:30'),
      type: 'travel',
      title: travels[1].name,
      activity: `Khám phá buổi chiều (${travels[1].estimatedDuration})`,
      estimatedCost: travels[1].estimatedCost,
    });
  }
  if (travels[2]) {
    timeline.push({
      time: shiftTime('17:15'),
      type: 'travel',
      title: travels[2].name,
      activity: `Tham quan & check-in (${travels[2].estimatedDuration})`,
      estimatedCost: travels[2].estimatedCost,
    });
  }
  if (dinner && dinner.id !== lunch?.id) {
    timeline.push({
      time: shiftTime('18:45'),
      type: 'food',
      title: dinner.name,
      activity: `Bữa tối đặc sản: ${dinner.dishSpecialty}`,
      estimatedCost: dinner.priceRange,
    });
  }

  return timeline;
}

export function refineOfflineRecommendation(
  payload: RefineRecommendationRequest
): RefineRecommendationResponse {
  const msg = payload.userMessage.toLowerCase();
  const region = payload.originalRequest.region;
  let travels = [...payload.currentRecommendation.travelPlaces];
  let foods = [...payload.currentRecommendation.foodPlaces];
  let estimatedTotalBudget = payload.currentRecommendation.estimatedTotalBudget;
  let didUpdatePlan = false;
  let shiftMinutes = 0;
  const changes: string[] = [];

  if (msg.includes('chay')) {
    const veg: RecommendedFoodPlace = {
      id: `off-veg-${Date.now()}`,
      name: `Nhà hàng Cơm Chay Thanh Đạm ${region}`,
      region,
      dishSpecialty: 'Cơm sen chay, nem rau củ và lẩu nấm thanh đạm',
      mealType: 'Trưa',
      address: `Trung tâm ${region}`,
      priceRange: '70.000đ - 150.000đ',
      openingHours: '09:00 - 21:00',
      reason: 'Đã đổi sang thực đơn chay thanh đạm theo yêu cầu của bạn.',
      tags: ['Đồ chay thanh đạm', 'Yên tĩnh'],
    };
    const lunchIdx = foods.findIndex(f => f.mealType === 'Trưa');
    if (lunchIdx >= 0) foods[lunchIdx] = veg;
    else foods = [veg, ...foods];
    didUpdatePlan = true;
    changes.push(`đổi bữa trưa sang ${veg.name}`);
  }

  if (msg.includes('cà phê') || msg.includes('cafe') || msg.includes('coffee')) {
    const existingIds = new Set(foods.map(f => f.id));
    const localCafe = LOCAL_FOOD_SPOTS.find(
      f =>
        f.mealType === 'Cà phê' &&
        (region === 'Tất cả' || f.region.toLowerCase() === region.toLowerCase()) &&
        !existingIds.has(f.id)
    );
    const cafe: RecommendedFoodPlace = localCafe || {
      id: `off-cafe-${Date.now()}`,
      name: `Tiệm Cà Phê Cổ ${region}`,
      region,
      dishSpecialty: 'Cà phê phin đậm vị, trà sen & bánh ngọt',
      mealType: 'Cà phê',
      address: `Khu trung tâm ${region}`,
      priceRange: '35.000đ - 65.000đ',
      openingHours: '07:00 - 22:00',
      reason: 'Thêm điểm dừng cà phê không gian đẹp theo yêu cầu của bạn.',
      tags: ['Cà phê không gian cổ', 'Thư giãn'],
    };
    foods.push(cafe);
    didUpdatePlan = true;
    changes.push(`thêm quán ${cafe.name}`);
  }

  if (
    msg.includes('bớt') ||
    msg.includes('bỏ') ||
    msg.includes('đỡ mệt') ||
    msg.includes('nhẹ nhàng') ||
    msg.includes('rút gọn')
  ) {
    if (travels.length > 1) {
      const removed = travels.pop()!;
      didUpdatePlan = true;
      changes.push(`bỏ điểm "${removed.name}" để lịch trình nhẹ nhàng hơn`);
    }
  }

  if (
    (msg.includes('thêm') || msg.includes('bổ sung')) &&
    (msg.includes('điểm') || msg.includes('chơi') || msg.includes('tham quan'))
  ) {
    const existingIds = new Set(travels.map(t => t.id));
    const extra = LOCAL_TRAVEL_SPOTS.find(
      t =>
        (region === 'Tất cả' || t.region.toLowerCase() === region.toLowerCase()) &&
        !existingIds.has(t.id)
    );
    if (extra) {
      travels.push(extra);
      didUpdatePlan = true;
      changes.push(`thêm điểm tham quan ${extra.name}`);
    }
  }

  if (msg.includes('tiết kiệm') || msg.includes('rẻ hơn') || msg.includes('miễn phí')) {
    estimatedTotalBudget = estimateBudget('Tiết kiệm', payload.originalRequest.duration);
    didUpdatePlan = true;
    changes.push(`điều chỉnh ngân sách tiết kiệm (${estimatedTotalBudget})`);
  }

  if (msg.includes('muộn hơn') || msg.includes('9h') || msg.includes('9 giờ')) {
    shiftMinutes = 60;
    didUpdatePlan = true;
    changes.push('lùi giờ xuất phát muộn hơn 1 tiếng');
  } else if (msg.includes('sớm hơn') || msg.includes('7h') || msg.includes('7 giờ')) {
    shiftMinutes = -45;
    didUpdatePlan = true;
    changes.push('đẩy giờ xuất phát sớm hơn 45 phút');
  }

  if (didUpdatePlan) {
    return {
      source: 'smart-fallback',
      reply: `Mình đã cập nhật lại lịch trình: ${changes.join('; ')}. Bạn hãy kiểm tra các tab Du lịch, Ăn uống và Lịch trình phía trên nhé!`,
      didUpdatePlan: true,
      updatedRecommendation: {
        ...payload.currentRecommendation,
        estimatedTotalBudget,
        travelPlaces: travels,
        foodPlaces: foods,
        suggestedTimeline: buildOfflineTimeline(travels, foods, shiftMinutes),
      },
    };
  }

  let reply = `Lịch trình hiện tại tại ${region} gồm ${travels.length} điểm du lịch và ${foods.length} điểm ăn uống (dự kiến ${estimatedTotalBudget}).`;
  if (msg.includes('đi bộ') || msg.includes('mệt')) {
    reply = 'Các điểm được sắp xếp khá gần nhau và có quãng nghỉ trưa hợp lý nên không quá mệt. Nếu muốn thoáng hơn nữa, bạn cứ nhắn "Bớt 1 điểm cho đỡ mệt" nhé!';
  } else if (msg.includes('chi phí') || msg.includes('bao nhiêu') || msg.includes('giá')) {
    reply = `Chi phí ước tính cho cả hành trình là ${estimatedTotalBudget}. Bạn có thể nhắn "Giảm chi phí tiết kiệm hơn" để mình tối ưu thêm các điểm miễn phí.`;
  } else {
    reply += ' Bạn có thể yêu cầu cụ thể như "Đổi bữa trưa sang đồ chay", "Thêm quán cà phê", "Bớt 1 điểm cho đỡ mệt" hoặc "Đi muộn hơn 1 tiếng" để mình chỉnh ngay nhé!';
  }

  return {
    source: 'smart-fallback',
    reply,
    didUpdatePlan: false,
    updatedRecommendation: payload.currentRecommendation,
  };
}

export function searchOfflinePlace(query: string): AiPlaceSearchResult {
  const clean = query.trim();
  const q = clean.toLowerCase();

  const quickDb: Array<Omit<AiPlaceSearchResult, 'source' | 'query'> & { keys: string[] }> = [
    {
      keys: ['hạ long', 'ha long', 'vịnh hạ long'],
      name: 'Vịnh Hạ Long',
      location: 'TP. Hạ Long, Quảng Ninh, Việt Nam',
      region: 'Quảng Ninh',
      category: 'Di sản Thiên nhiên Thế giới UNESCO',
      summary: 'Kỳ quan thiên nhiên với gần 2.000 đảo đá vôi hùng vĩ nhô lên giữa làn nước xanh ngọc cùng hệ thống hang động thạch nhũ tuyệt đẹp.',
      historyAndCulture: 'Hai lần được UNESCO công nhận là Di sản Thiên nhiên Thế giới, gắn liền với các di chỉ khảo cổ văn hóa Soi Nhụ, Cái Bèo và Hạ Long.',
      bestTimeToVisit: 'Tháng 3 - 5 & tháng 9 - 11',
      openingHours: '07:00 - 18:00',
      ticketPrice: 'Từ 290.000đ/tuyến vịnh',
      estimatedDuration: '4 - 6 giờ hoặc 2 ngày 1 đêm',
      highlights: ['Hang Sửng Sốt & Động Thiên Cung', 'Đảo Ti Tốp ngắm toàn cảnh', 'Chèo kayak Hang Luồn', 'Ngắm hoàng hôn trên vịnh'],
      mustTryFoods: [
        { name: 'Chả mực giã tay Hạ Long', dish: 'Chả mực vàng giòn ăn cùng xôi trắng hoặc bánh cuốn', priceRange: '60.000đ - 120.000đ' },
        { name: 'Sữa chua trân châu Hạ Long', dish: 'Tráng miệng mát lạnh đặc trưng đất mỏ', priceRange: '25.000đ - 40.000đ' },
      ],
      travelTips: ['Nên đi tàu từ sáng sớm để ngắm vịnh trong nắng nhẹ và ít đông.', 'Mang giày bám tốt nếu dự định leo đỉnh đảo Ti Tốp.'],
      coordinates: { latitude: 20.9101, longitude: 107.1839 },
    },
    {
      keys: ['sa pa', 'sapa', 'fansipan'],
      name: 'Sa Pa & Đỉnh Fansipan',
      location: 'Thị xã Sa Pa, Lào Cai, Việt Nam',
      region: 'Lào Cai',
      category: 'Du lịch Núi cao & Văn hóa Bản địa',
      summary: 'Thị trấn trong mây nổi tiếng với ruộng bậc thang kỳ vĩ, khí hậu se lạnh quanh năm và đỉnh Fansipan cao 3.143m.',
      historyAndCulture: 'Nơi giao thoa bản sắc văn hóa của các dân tộc H’Mông, Dao Đỏ, Tày, Giáy với nghề dệt thổ cẩm và chợ phiên vùng cao.',
      bestTimeToVisit: 'Tháng 9 - 10 (mùa lúa chín) hoặc tháng 3 - 5',
      openingHours: 'Cả ngày (Cáp treo: 07:30 - 17:30)',
      ticketPrice: 'Bản Cát Cát ~150.000đ • Cáp treo ~800.000đ',
      estimatedDuration: '2 ngày 1 đêm',
      highlights: ['Nóc nhà Đông Dương Fansipan', 'Bản Cát Cát & Thung lũng Mường Hoa', 'Đèo Ô Quy Hồ săn mây', 'Nhà thờ Đá Sa Pa'],
      mustTryFoods: [
        { name: 'Lẩu cá tầm & cá hồi Sa Pa', dish: 'Cá suối lạnh thịt chắc ăn nóng cực hợp khí trời se lạnh', priceRange: '200.000đ - 350.000đ' },
        { name: 'Đồ nướng chợ đêm', dish: 'Thịt xiên cải mèo, cơm lam, trứng nướng than hồng', priceRange: '80.000đ - 150.000đ' },
      ],
      travelTips: ['Luôn mang áo khoác ấm khi lên đỉnh Fansipan hoặc dạo phố buổi tối.', 'Ưu tiên giày thể thao chống trượt.'],
      coordinates: { latitude: 22.3364, longitude: 103.8438 },
    },
    {
      keys: ['phú quốc', 'phu quoc'],
      name: 'Đảo Ngọc Phú Quốc',
      location: 'TP. Phú Quốc, Kiên Giang, Việt Nam',
      region: 'Kiên Giang',
      category: 'Biển đảo & Nghỉ dưỡng',
      summary: 'Hòn đảo lớn nhất Việt Nam sở hữu bãi cát trắng mịn, nước biển xanh trong và hoàng hôn rực rỡ bậc nhất.',
      historyAndCulture: 'Nổi tiếng với nghề làm nước mắm truyền thống hàng trăm năm, vườn tiêu xanh ngát và đời sống làng chài Hàm Ninh mộc mạc.',
      bestTimeToVisit: 'Tháng 11 - tháng 4 năm sau (mùa khô)',
      openingHours: 'Mở cửa cả ngày',
      ticketPrice: 'Bãi biển miễn phí • Tour đảo từ 550.000đ',
      estimatedDuration: '2 - 3 ngày',
      highlights: ['Bãi Sao & Bãi Khem', 'Cáp treo Hòn Thơm vượt biển', 'Ngắm hoàng hôn Cầu Hôn', 'Chợ đêm Phú Quốc'],
      mustTryFoods: [
        { name: 'Bún quậy Kiến Xây', dish: 'Bún tươi ép tại chỗ ăn cùng chả tôm, chả cá thơm ngọt', priceRange: '50.000đ - 85.000đ' },
        { name: 'Gỏi cá trích Phú Quốc', dish: 'Cá trích tươi cuốn bánh tráng dừa nạo chấm nước mắm nhĩ', priceRange: '150.000đ - 220.000đ' },
      ],
      travelTips: ['Chia lịch trình Bắc Đảo và Nam Đảo theo từng ngày để tối ưu di chuyển.'],
      coordinates: { latitude: 10.2899, longitude: 103.984 },
    },
    {
      keys: ['bà nà', 'ba na', 'cầu vàng', 'cau vang'],
      name: 'Bà Nà Hills & Cầu Vàng',
      location: 'Hòa Ninh, Hòa Vang, Đà Nẵng',
      region: 'Đà Nẵng',
      category: 'Khu du lịch Núi & Kiến trúc',
      summary: 'Khu du lịch trên đỉnh núi Chúa cao 1.487m nổi tiếng với Cầu Vàng biểu tượng, Làng Pháp cổ kính và thời tiết 4 mùa trong một ngày.',
      historyAndCulture: 'Khu nghỉ dưỡng núi hình thành từ đầu thế kỷ XX với hầm rượu Debay cổ năm 1923 và chùa Linh Ứng trên đỉnh núi.',
      bestTimeToVisit: 'Tháng 3 - tháng 9 (trời quang, ít sương mù)',
      openingHours: '07:00 - 22:00',
      ticketPrice: '900.000đ - 950.000đ (vé cáp treo)',
      estimatedDuration: '1 ngày',
      highlights: ['Cầu Vàng biểu tượng', 'Làng Pháp & Vườn hoa', 'Hầm rượu cổ Debay', 'Fantasy Park'],
      mustTryFoods: [
        { name: 'Buffet nhà hàng Beer Plaza', dish: 'Đa dạng món Á - Âu và đặc sản miền Trung trên đỉnh núi', priceRange: '300.000đ - 380.000đ' },
      ],
      travelTips: ['Nên đi chuyến cáp treo sớm trước 08:00 để chụp ảnh Cầu Vàng ít đông.'],
      coordinates: { latitude: 15.9977, longitude: 107.9881 },
    },
    {
      keys: ['phong nha', 'kẻ bàng', 'ke bang'],
      name: 'Vườn Quốc gia Phong Nha - Kẻ Bàng',
      location: 'Bố Trạch, Quảng Bình, Việt Nam',
      region: 'Quảng Bình',
      category: 'Di sản Thiên nhiên Thế giới UNESCO',
      summary: 'Vương quốc hang động kỳ vĩ với Động Phong Nha, Động Thiên Đường, Suối Nước Moọc và hang Sơn Đoòng lớn nhất thế giới.',
      historyAndCulture: 'Hệ thống núi đá vôi karst cổ hàng trăm triệu năm tuổi và dấu ấn lịch sử trên tuyến đường Trường Sơn.',
      bestTimeToVisit: 'Tháng 3 - tháng 8 (mùa khô)',
      openingHours: '07:30 - 16:30',
      ticketPrice: '150.000đ - 250.000đ/động',
      estimatedDuration: '1 - 2 ngày',
      highlights: ['Đi thuyền sông Son vào Động Phong Nha', 'Thạch nhũ Động Thiên Đường', 'Suối Nước Moọc xanh ngọc'],
      mustTryFoods: [
        { name: 'Gà nướng chấm muối cheo', dish: 'Gà đồi nướng nguyên con ăn kèm xôi gấc và muối lá rừng', priceRange: '150.000đ - 250.000đ' },
      ],
      travelTips: ['Kết hợp Động Thiên Đường buổi sáng và Suối Nước Moọc buổi chiều.'],
      coordinates: { latitude: 17.5906, longitude: 106.2833 },
    },
  ];

  const foundQuick = quickDb.find(item => item.keys.some(k => q.includes(k)));
  if (foundQuick) {
    const { keys: _keys, ...rest } = foundQuick;
    return { source: 'smart-fallback', query: clean, ...rest };
  }

  const matchedLocal = LOCAL_TRAVEL_SPOTS.find(
    s =>
      s.name.toLowerCase().includes(q) ||
      q.includes(s.name.toLowerCase()) ||
      s.region.toLowerCase() === q
  );
  if (matchedLocal) {
    const foods = LOCAL_FOOD_SPOTS.filter(
      f => f.region.toLowerCase() === matchedLocal.region.toLowerCase()
    ).map(f => ({
      name: f.name,
      dish: f.dishSpecialty,
      priceRange: f.priceRange,
    }));

    return {
      source: 'smart-fallback',
      query: clean,
      name: matchedLocal.name,
      location: matchedLocal.address,
      region: matchedLocal.region,
      category: matchedLocal.category,
      summary: matchedLocal.reason,
      historyAndCulture: `${matchedLocal.name} là điểm đến tiêu biểu tại ${matchedLocal.region} thuộc nhóm ${matchedLocal.category.toLowerCase()}.`,
      bestTimeToVisit: matchedLocal.bestTime,
      openingHours: matchedLocal.bestTime,
      ticketPrice: matchedLocal.estimatedCost,
      estimatedDuration: matchedLocal.estimatedDuration,
      highlights: matchedLocal.highlights,
      mustTryFoods: foods,
      travelTips: [
        `Nên ghé tham quan vào khung giờ ${matchedLocal.bestTime}.`,
        'Bấm "Lập lịch trình tại đây" để tự động gợi ý thêm quán ngon gần địa danh này.',
      ],
      coordinates: matchedLocal.coordinates,
    };
  }

  return {
    source: 'smart-fallback',
    query: clean,
    name: clean,
    location: 'Điểm đến đang tra cứu',
    region: clean,
    category: 'Địa danh du lịch & văn hóa',
    summary: `Hiện ứng dụng đang dùng chế độ ngoại tuyến nên chưa tải được phân tích AI chi tiết cho "${clean}". Hãy kết nối máy chủ để tra cứu thời gian thực bất kỳ địa danh nào.`,
    historyAndCulture: `Mỗi địa danh như "${clean}" đều mang nét độc đáo về cảnh quan, lịch sử và ẩm thực địa phương.`,
    bestTimeToVisit: 'Buổi sáng sớm hoặc chiều mát',
    openingHours: '07:30 - 17:30 (tham khảo)',
    ticketPrice: 'Đang cập nhật',
    estimatedDuration: '2 - 3 giờ',
    highlights: ['Cảnh quan & văn hóa bản địa', 'Ẩm thực địa phương quanh khu vực'],
    mustTryFoods: [
      {
        name: `Đặc sản quanh ${clean}`,
        dish: 'Khám phá các quán truyền thống địa phương gần điểm tham quan',
        priceRange: '40.000đ - 150.000đ',
      },
    ],
    travelTips: [
      'Kết nối máy chủ để Trợ lý AI trả về thông tin chi tiết, giá vé và tọa độ GPS cho mọi địa danh.',
    ],
  };
}
