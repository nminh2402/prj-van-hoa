import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { Header } from '../../components/common/Header';
import { PlaceSearchButton } from '../../components/common/PlaceSearchButton';
import { artifactApi } from '../../api/artifactApi';
import { siteApi } from '../../api/siteApi';
import { CulturalArtifact, HeritageSite } from '@prj-van-hoa/shared';
import { getImageSource } from '../../assets/heritageImages';
import { getRegionDefaultCoordinates } from '../../utils/geoUtils';

const REGIONS = [
  {
    id: 'hanoi',
    name: 'Hà Nội',
    subtitle: '8 điểm nổi bật',
    image: 'local:hanoi_hoankiem',
  },
  {
    id: 'ninhbinh',
    name: 'Ninh Bình',
    subtitle: '1 điểm nổi bật',
    image: 'local:trang_an',
  },
  {
    id: 'hue',
    name: 'Huế',
    subtitle: '1 điểm nổi bật',
    image: 'local:dai_noi_hue',
  },
  {
    id: 'hoian',
    name: 'Hội An',
    subtitle: '1 điểm nổi bật',
    image: 'local:hoi_an',
  },
];

const MOCK_SITES: HeritageSite[] = [
  {
    id: 'site-01',
    name: 'Văn Miếu - Quốc Tử Giám',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    coordinates: { latitude: 21.0285, longitude: 105.8355 },
    description: 'Được xây dựng từ năm 1070 dưới thời vua Lý Thánh Tông, Văn Miếu - Quốc Tử Giám là trường đại học đầu tiên của Việt Nam, nơi đào tạo hàng nghìn bậc hiền tài cho đất nước suốt hơn 700 năm.',
    architectureNote: 'Quần thể kiến trúc mang đậm dấu ấn phong kiến thời Lý - Lê với 5 khu vực đối xứng qua trục thần đạo: Văn Miếu Môn, Đại Trung Môn, Khuê Văn Các, Giếng Thiên Quang và khu Thái Học.',
    interestingFacts: [
      '82 tấm Bia Tiến sĩ đặt trên lưng rùa đá đã được UNESCO ghi danh là Di sản Tư liệu Thế giới.',
      'Khuê Văn Các (xây năm 1805) được chọn làm biểu tượng chính thức của Thủ đô Hà Nội.',
      'Vào mỗi dịp đầu xuân hay trước kỳ thi lớn, học sinh thường đến đây xin chữ cầu may mắn.',
    ],
    coverImage: 'local:van_mieu',
    gallery: ['local:van_mieu', 'local:van_mieu_2', 'local:van_mieu_3', 'local:van_mieu_4', 'local:van_mieu_5', 'local:van_mieu_6', 'local:van_mieu_7', 'local:van_mieu_8', 'local:van_mieu_9'],
    openingHours: '08:00 - 17:30',
    ticketPrice: '₫ 70,000',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
    rating: 4.8,
    reviewCount: 2450,
    estimatedDuration: '90 phút',
    highlights: ['Mở cửa hôm nay', 'Có Audio Guide'],
    discountNote: 'Giảm 50% HSSV & người cao tuổi',
    reviews: [
      {
        id: 'vm-1',
        author: 'Nguyễn Minh Anh',
        date: '2026-11-21',
        rating: 5.0,
        label: 'Hài lòng',
        comment: '82 tấm Bia Tiến sĩ trên lưng rùa đá rất uy nghiêm. Mình đi buổi sáng sớm nên mát mẻ, chụp ảnh Khuê Văn Các cực đẹp.',
      },
      {
        id: 'vm-2',
        author: 'Phạm Đức Mạnh',
        date: '2026-11-15',
        rating: 4.8,
        label: 'Hài lòng',
        comment: 'Không gian yên tĩnh giữa lòng Hà Nội, nhiều cây cổ thụ. Các bạn sinh viên nhớ mang thẻ để được giảm giá vé.',
      },
      {
        id: 'vm-3',
        author: 'Đỗ Khánh Linh',
        date: '2026-11-08',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Rất ý nghĩa khi đưa các em nhỏ tới tìm hiểu truyền thống hiếu học của cha ông.',
      },
    ],
  },
  {
    id: 'site-02',
    name: 'Di tích Nhà tù Hỏa Lò',
    address: 'Số 1 Hỏa Lò, Trần Hưng Đạo, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0253, longitude: 105.8465 },
    description: 'Được thực dân Pháp xây dựng năm 1896 trên đất làng Phụ Khánh xưa, Nhà tù Hỏa Lò là chứng tích lịch sử sống động về ý chí kiên cường của các chiến sĩ yêu nước Việt Nam.',
    architectureNote: 'Kiến trúc tường đá dày cao 4m bao quanh cùng hệ thống xà lim, phòng giam tập thể và máy chém cổ được bảo tồn nguyên vẹn giữa lòng phố thị.',
    interestingFacts: [
      'Từng được phi công Mỹ gọi bằng biệt danh "Hilton Hà Nội" trong thời kỳ chiến tranh.',
      'Cây bàng cổ thụ trong sân tù là nơi các tù nhân chính trị lấy lá, vỏ cây làm thuốc chữa bệnh.',
      'Nổi tiếng với tour trải nghiệm ban đêm "Đêm Thiêng Liêng" tái hiện lịch sử đầy xúc động.',
    ],
    coverImage: 'local:hoa_lo',
    gallery: ['local:hoa_lo', 'local:hoa_lo_2', 'local:hoa_lo_3', 'local:hoa_lo_4', 'local:hoa_lo_5', 'local:hoa_lo_6', 'local:hoa_lo_7', 'local:hoa_lo_8', 'local:hoa_lo_9'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 50,000',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
    rating: 4.9,
    reviewCount: 3120,
    estimatedDuration: '90 phút',
    highlights: ['Thuyết minh tai nghe', 'Đặt vé trước'],
    discountNote: 'Miễn phí trẻ em dưới 15 tuổi',
    reviews: [
      {
        id: 'hl-1',
        author: 'Trần Hoàng Nam',
        date: '2026-11-19',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Tour Đêm Thiêng Liêng thực sự xúc động, ánh sáng và âm thanh tái hiện chân thực khiến mình nổi da gà.',
      },
      {
        id: 'hl-2',
        author: 'Vũ Ngọc Mai',
        date: '2026-11-11',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Nên thuê tai nghe thuyết minh ở quầy vé để nghe trọn vẹn câu chuyện về từng khu xà lim và cây bàng cổ thụ.',
      },
    ],
  },
  {
    id: 'site-03',
    name: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
    address: 'Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0252, longitude: 105.8585 },
    description: 'Nơi lưu giữ hơn 200.000 hiện vật, tài liệu quý giá phản ánh tiến trình lịch sử dân tộc Việt Nam từ thời tiền sử đến thời kỳ hiện đại.',
    architectureNote: 'Công trình tiêu biểu cho phong cách kiến trúc Đông Dương (Indochine), kết hợp hài hòa giữa mái ngói bát giác truyền thống phương Đông và kết cấu phương Tây.',
    interestingFacts: [
      'Lưu giữ nhiều Bảo vật Quốc gia như Trống đồng Ngọc Lũ, Trống đồng Hoàng Hạ, Bia Võ Cạnh.',
      'Tòa nhà chính vốn là Bảo tàng Louis Finot được người Pháp xây dựng từ năm 1926.',
      'Hệ thống trưng bày được chia thành 5 giai đoạn lịch sử nối tiếp nhau rất dễ theo dõi.',
    ],
    coverImage: 'local:bao_tang_lich_su',
    gallery: ['local:bao_tang_lich_su', 'local:bao_tang_2', 'local:bao_tang_3', 'local:bao_tang_4', 'local:bao_tang_5', 'local:bao_tang_6', 'local:bao_tang_7', 'local:bao_tang_8', 'local:bao_tang_9'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 40,000',
    region: 'Hà Nội',
    category: 'Bảo tàng',
    rating: 4.6,
    reviewCount: 980,
    estimatedDuration: '90 phút',
    highlights: ['Quét AI hiện vật', 'Audio Guide'],
    discountNote: 'Giảm 50% cho sinh viên',
    reviews: [
      {
        id: 'bt-1',
        author: 'Lê Thu Hà',
        date: '2026-11-14',
        rating: 4.5,
        label: 'Hài lòng',
        comment: 'Tòa nhà kiến trúc Đông Dương rất đẹp, bên trong trưng bày Trống đồng Ngọc Lũ và nhiều cổ vật quý.',
      },
      {
        id: 'bt-2',
        author: 'Hoàng Gia Bảo',
        date: '2026-11-03',
        rating: 4.8,
        label: 'Hài lòng',
        comment: 'Đi theo trình tự các phòng trưng bày từ thời tiền sử đến cận đại rất dễ hiểu, mát mẻ.',
      },
    ],
  },
  {
    id: 'site-04',
    name: 'Chùa Trấn Quốc - Hồ Tây',
    address: 'Đường Thanh Niên, Tây Hồ, Hà Nội',
    coordinates: { latitude: 21.0478, longitude: 105.8369 },
    description: 'Ngôi chùa cổ nhất Thăng Long - Hà Nội với lịch sử hơn 1.500 năm, từng là trung tâm Phật giáo của kinh thành qua các triều đại Lý, Trần.',
    architectureNote: 'Nổi bật với Bảo tháp Lục độ đài sen cao 15m gồm 11 tầng đối xứng, soi bóng xuống mặt nước Hồ Tây thơ mộng.',
    interestingFacts: [
      'Được xây dựng từ năm 541 dưới thời vua Lý Nam Đế với tên gọi ban đầu là chùa Khai Quốc.',
      'Trong khuôn viên có cây bồ đề quý được Tổng thống Ấn Độ tặng năm 1959, chiết từ cây bồ đề nơi Đức Phật thành đạo.',
      'Là một trong những điểm ngắm hoàng hôn đẹp nhất tại Hà Nội.',
    ],
    coverImage: 'local:chua_tran_quoc',
    gallery: ['local:chua_tran_quoc', 'local:tran_quoc_2', 'local:tran_quoc_3', 'local:tran_quoc_4', 'local:tran_quoc_5', 'local:tran_quoc_6', 'local:tran_quoc_7', 'local:tran_quoc_8', 'local:tran_quoc_9'],
    openingHours: '07:30 - 18:00',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Kiến trúc tâm linh',
    rating: 4.8,
    reviewCount: 1640,
    estimatedDuration: '45 phút',
    highlights: ['Vào cửa tự do', 'Check-in hoàng hôn'],
    reviews: [
      {
        id: 'tq-1',
        author: 'Ngô Thanh Tâm',
        date: '2026-11-17',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Đến tầm 5 giờ chiều ngắm hoàng hôn trên Hồ Tây và Bảo tháp Lục độ đài sen cực kỳ bình yên.',
      },
    ],
  },
  {
    id: 'site-05',
    name: 'Hoàng thành Thăng Long',
    address: '19C Hoàng Diệu, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0348, longitude: 105.8402 },
    description: 'Di sản Văn hóa Thế giới được UNESCO công nhận, là trung tâm quyền lực chính trị suốt 13 thế kỷ liên tiếp của các triều đại phong kiến Việt Nam.',
    architectureNote: 'Gồm khu di tích khảo cổ 18 Hoàng Diệu và các công trình bề thế như Đoan Môn, Điện Kính Thiên, Hậu Lâu, Cột cờ Hà Nội.',
    interestingFacts: [
      'Sở hữu tầng văn hóa khảo cổ học chồng xếp liên tục hơn 1.300 năm — cực kỳ hiếm trên thế giới.',
      'Còn lưu giữ hầm chỉ huy Tác chiến D67 — nơi đưa ra nhiều quyết định lịch sử trong kháng chiến.',
      'Thường xuyên tổ chức triển lãm cổ vật và lễ hội văn hóa cung đình tái hiện.',
    ],
    coverImage: 'local:hoang_thanh',
    gallery: ['local:hoang_thanh', 'local:hoang_thanh_2', 'local:hoang_thanh_3', 'local:hoang_thanh_4', 'local:hoang_thanh_5', 'local:hoang_thanh_6', 'local:hoang_thanh_7', 'local:hoang_thanh_8', 'local:hoang_thanh_9'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 100,000',
    region: 'Hà Nội',
    category: 'Di sản UNESCO',
    rating: 4.7,
    reviewCount: 1820,
    estimatedDuration: '2 giờ',
    highlights: ['Mở cửa hôm nay', 'Quét AI hiện vật'],
    discountNote: 'Miễn phí trẻ em dưới 16 tuổi',
    reviews: [
      {
        id: 'ht-1',
        author: 'Đặng Quốc Huy',
        date: '2026-11-16',
        rating: 4.8,
        label: 'Hài lòng',
        comment: 'Khu khảo cổ học và hầm D67 rất ấn tượng, không gian rộng rãi thoáng đãng.',
      },
      {
        id: 'ht-2',
        author: 'Bùi Phương Thảo',
        date: '2026-11-06',
        rating: 4.6,
        label: 'Hài lòng',
        comment: 'Cổng Đoan Môn lên ảnh rất cổ kính, cuối tuần hay có hoạt động trải nghiệm cho học sinh.',
      },
    ],
  },
  {
    id: 'site-09',
    name: 'Lăng Chủ tịch Hồ Chí Minh (Quảng trường Ba Đình)',
    address: 'Số 2 Hùng Vương, Điện Biên, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0368, longitude: 105.8347 },
    description: 'Công trình lịch sử – văn hóa đặc biệt tại Quảng trường Ba Đình, nơi lưu giữ thi hài Chủ tịch Hồ Chí Minh và gắn liền với Tuyên ngôn Độc lập 2/9/1945.',
    architectureNote: 'Lăng cao 21.6m với 3 lớp kiến trúc mang dáng dấp ngôi nhà sàn truyền thống, ốp đá granite xám và trang trí các loại gỗ quý từ mọi miền Tổ quốc.',
    interestingFacts: [
      'Nghi lễ Thượng cờ lúc 6:00 sáng và Hạ cờ lúc 21:00 tối diễn ra trang nghiêm mỗi ngày.',
      'Ngay phía sau Lăng là Khu di tích Phủ Chủ tịch, Ao cá Bác Hồ và Nhà sàn gỗ giản dị.',
      'Khuôn viên trồng hơn 250 loài thực vật, hoa quý đại diện cho các vùng miền Việt Nam.',
    ],
    coverImage: 'local:lang_bac_1',
    gallery: ['local:lang_bac_1', 'local:lang_bac_2', 'local:lang_bac_3', 'local:lang_bac_4', 'local:lang_bac_5', 'local:lang_bac_6', 'local:lang_bac_7', 'local:lang_bac_8', 'local:lang_bac_9'],
    openingHours: '07:30 - 10:30 (Thứ 3, 4, 5, 7, CN)',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
    rating: 4.9,
    reviewCount: 8200,
    estimatedDuration: '90 phút',
    highlights: ['Vào cửa tự do', 'Trang phục lịch sự'],
    reviews: [
      {
        id: 'lb-1',
        author: 'Nguyễn Tuấn Kiệt',
        date: '2026-11-22',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Nên đi từ 6h sáng để xem lễ Thượng cờ rồi xếp hàng vào viếng Lăng luôn, rất trang nghiêm và xúc động.',
      },
      {
        id: 'lb-2',
        author: 'Trịnh Hồng Nhung',
        date: '2026-11-10',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Khuôn viên sạch đẹp, đi tiếp sang Nhà sàn Bác Hồ và Ao cá rất yên bình. Nhớ mặc trang phục chỉnh tề.',
      },
      {
        id: 'lb-3',
        author: 'Lý Văn Hùng',
        date: '2026-11-02',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Lần nào ra Hà Nội cũng đưa bố mẹ tới Quảng trường Ba Đình buổi tối hóng mát và xem lễ Hạ cờ.',
      },
    ],
  },
  {
    id: 'site-10',
    name: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn',
    address: 'Phố Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0307, longitude: 105.8524 },
    description: 'Trái tim văn hóa của Thủ đô Hà Nội gắn liền với truyền thuyết vua Lê Thái Tổ trả gươm thần cho Rùa Vàng, nổi bật với Cầu Thê Húc đỏ son và Tháp Rùa cổ kính.',
    architectureNote: 'Quần thể Đền Ngọc Sơn tọa lạc trên đảo Ngọc giữa hồ, nối với bờ qua cầu Thê Húc uốn cong như con tôm và cổng Tháp Bút – Đài Nghiên mang đậm tư tưởng Nho học.',
    interestingFacts: [
      'Trong đền Ngọc Sơn còn lưu giữ tiêu bản cụ Rùa Hồ Gươm huyền thoại.',
      'Cuối tuần (từ tối thứ 6 đến hết Chủ nhật), khu vực quanh hồ trở thành Phố đi bộ sôi động.',
      'Cầu Thê Húc có nghĩa là "nơi đậu ánh sáng Mặt Trời buổi sớm mai".',
    ],
    coverImage: 'local:ho_guom_1',
    gallery: ['local:ho_guom_1', 'local:ho_guom_2', 'local:ho_guom_3', 'local:ho_guom_4', 'local:ho_guom_5', 'local:ho_guom_6', 'local:ho_guom_7', 'local:ho_guom_8', 'local:ho_guom_9'],
    openingHours: '08:00 - 18:00',
    ticketPrice: '₫ 30,000',
    region: 'Hà Nội',
    category: 'Danh thắng & Di tích',
    rating: 4.9,
    reviewCount: 9500,
    estimatedDuration: '60 phút',
    highlights: ['Phố đi bộ cuối tuần', 'Check-in Tháp Rùa'],
    discountNote: 'Miễn phí dạo quanh hồ, vé vào Đền Ngọc Sơn 30K',
    reviews: [
      {
        id: 'hg-1',
        author: 'Phan Anh Thư',
        date: '2026-11-20',
        rating: 4.9,
        label: 'Hài lòng',
        comment: 'Tối cuối tuần đi dạo quanh hồ rất vui, cầu Thê Húc lên đèn đẹp và có nhiều tiết mục nhạc dân tộc.',
      },
    ],
  },
  {
    id: 'site-11',
    name: 'Làng Gốm Cổ Truyền Bát Tràng',
    address: 'Xã Bát Tràng, Huyện Gia Lâm, Hà Nội',
    coordinates: { latitude: 20.9776, longitude: 105.9136 },
    description: 'Làng nghề gốm sứ lâu đời bậc nhất Việt Nam bên bờ sông Hồng với hơn 500 năm lịch sử, nổi tiếng với men ngọc, men rạn và gốm hoa lam tinh xảo.',
    architectureNote: 'Điểm nhấn mới là Bảo tàng Gốm Bát Tràng thiết kế mô phỏng 7 bàn xoay gốm khổng lồ uốn lượn bên cạnh khu làng cổ tường gạch rêu phong.',
    interestingFacts: [
      'Du khách có thể tự tay ngồi bàn xoay nặn gốm và vẽ trang trí sản phẩm mang về.',
      'Làng cổ Bát Tràng có những con ngõ nhỏ chỉ vừa một người đi, tường phơi đầy than tổ ong.',
      'Chợ gốm Bát Tràng bày bán hàng nghìn sản phẩm từ đồ thờ, ấm chén đến đồ trang trí.',
    ],
    coverImage: 'local:bat_trang_1',
    gallery: ['local:bat_trang_1', 'local:bat_trang_2', 'local:bat_trang_3', 'local:bat_trang_4', 'local:bat_trang_5', 'local:bat_trang_6', 'local:bat_trang_7', 'local:bat_trang_8', 'local:bat_trang_9'],
    openingHours: '08:00 - 18:00',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Làng nghề truyền thống',
    rating: 4.7,
    reviewCount: 4100,
    estimatedDuration: '2.5 giờ',
    highlights: ['Trải nghiệm nặn gốm', 'Bảo tàng Gốm'],
    discountNote: 'Phí nặn gốm trải nghiệm từ ₫ 50,000',
  },
  {
    id: 'site-06',
    name: 'Quần thể Danh thắng Tràng An - Tam Cốc',
    address: 'Hoa Lư, Ninh Bình',
    coordinates: { latitude: 20.2506, longitude: 105.9367 },
    description: 'Di sản hỗn hợp Văn hóa và Thiên nhiên Thế giới đầu tiên tại Đông Nam Á, kết hợp hài hòa giữa núi đá vôi karst hùng vĩ và dấu tích kinh đô Hoa Lư cổ.',
    architectureNote: 'Hệ thống 31 thung lũng ngập nước thông nhau qua 48 hang động xuyên thủy kỳ ảo cùng các đền, phủ cổ kính ẩn mình bên sườn núi.',
    interestingFacts: [
      'Được mệnh danh là "Vịnh Hạ Long trên cạn" với những tuyến đò chèo tay yên bình.',
      'Từng được chọn làm bối cảnh quay chính cho bộ phim bom tấn Hollywood "Kong: Skull Island".',
      'Khu vực cố đô Hoa Lư gần đó là kinh đô đầu tiên của nhà nước phong kiến tập quyền Việt Nam.',
    ],
    coverImage: 'local:trang_an',
    gallery: ['local:trang_an', 'local:trang_an_2', 'local:trang_an_3', 'local:trang_an_4', 'local:trang_an_5', 'local:trang_an_6', 'local:trang_an_7', 'local:trang_an_8', 'local:trang_an_9'],
    openingHours: '07:00 - 17:00',
    ticketPrice: '₫ 250,000',
    region: 'Ninh Bình',
    category: 'Di sản UNESCO',
    rating: 4.9,
    reviewCount: 5400,
    estimatedDuration: '3 giờ',
    highlights: ['Bao gồm vé đò', 'Mở cửa hôm nay'],
    discountNote: 'Trẻ em dưới 1m miễn phí',
    reviews: [
      {
        id: 'ta-1',
        author: 'Nguyễn Hải Đăng',
        date: '2026-11-18',
        rating: 5.0,
        label: 'Hài lòng',
        comment: 'Ngồi đò đi qua các hang động xuyên thủy rất mát và hùng vĩ, cảnh đẹp như tranh.',
      },
      {
        id: 'ta-2',
        author: 'Cao Mỹ Duyên',
        date: '2026-11-05',
        rating: 4.8,
        label: 'Hài lòng',
        comment: 'Nên đi tuyến 2 hoặc tuyến 3 vào buổi sáng để tránh nắng gắt.',
      },
    ],
  },
  {
    id: 'site-07',
    name: 'Đại Nội Kinh Thành Huế (Hoàng Thành)',
    address: 'Đường 23/8, Thuận Hòa, TP. Huế',
    coordinates: { latitude: 16.4698, longitude: 107.5784 },
    description: 'Quần thể di tích Cố đô Huế – trung tâm chính trị và văn hóa của triều đại nhà Nguyễn (1802–1945) bên bờ sông Hương thơ mộng.',
    architectureNote: 'Quy hoạch theo nguyên tắc phong thủy phương Đông với Ngọ Môn uy nghi, Điện Thái Hòa lợp ngói hoàng lưu ly và Tử Cấm Thành.',
    interestingFacts: [
      'Là di sản văn hóa thế giới đầu tiên của Việt Nam được UNESCO công nhận (năm 1993).',
      'Còn bảo tồn nghệ thuật Nhã nhạc Cung đình Huế — Di sản văn hóa phi vật thể đại diện của nhân loại.',
      'Sở hữu hơn 100 công trình kiến trúc cung đình được chạm trổ gỗ sơn son thếp vàng tinh xảo.',
    ],
    coverImage: 'local:dai_noi_hue',
    gallery: ['local:dai_noi_hue', 'local:hue_2', 'local:hue_3', 'local:hue_4', 'local:hue_5', 'local:hue_6', 'local:hue_7', 'local:hue_8', 'local:hue_9'],
    openingHours: '07:00 - 17:30',
    ticketPrice: '₫ 200,000',
    region: 'Huế',
    category: 'Di sản UNESCO',
    rating: 4.8,
    reviewCount: 4200,
    estimatedDuration: '2.5 giờ',
    highlights: ['Vé điện tử', 'Thuyết minh tự động'],
    discountNote: 'Combo lăng tẩm tiết kiệm 20%',
    reviews: [
      {
        id: 'hu-1',
        author: 'Tôn Nữ Bảo Ngọc',
        date: '2026-11-13',
        rating: 4.9,
        label: 'Hài lòng',
        comment: 'Đại Nội rất rộng, kiến trúc cung đình uy nghiêm. Nên dành ít nhất nửa buổi để đi hết.',
      },
    ],
  },
  {
    id: 'site-08',
    name: 'Phố Cổ Hội An & Chùa Cầu',
    address: 'Phường Minh An, TP. Hội An, Quảng Nam',
    coordinates: { latitude: 15.8772, longitude: 108.3261 },
    description: 'Thương cảng quốc tế sầm uất bậc nhất Đông Nam Á thế kỷ XVI-XVII, lưu giữ gần như nguyên vẹn kiến trúc đô thị cổ.',
    architectureNote: 'Sự giao thoa độc đáo giữa kiến trúc nhà ống tường vàng Việt Nam, hội quán người Hoa và cầu gỗ có mái che kiểu Nhật Bản (Chùa Cầu).',
    interestingFacts: [
      'Vào đêm 14 Âm lịch hàng tháng, cả phố cổ tắt đèn điện để thắp sáng bằng hàng nghìn chiếc đèn lồng.',
      'Chùa Cầu (Lai Viễn Kiều) có tuổi đời hơn 400 năm và được in hình trên tờ tiền 20.000 VNĐ.',
      'Ẩm thực đặc trưng nổi tiếng thế giới như Cao Lầu, Mì Quảng, Bánh mì Phượng.',
    ],
    coverImage: 'local:hoi_an',
    gallery: ['local:hoi_an', 'local:hoi_an_2', 'local:hoi_an_3', 'local:hoi_an_4', 'local:hoi_an_5', 'local:hoi_an_6', 'local:hoi_an_7', 'local:hoi_an_8', 'local:hoi_an_9'],
    openingHours: '07:00 - 21:30',
    ticketPrice: '₫ 80,000',
    region: 'Hội An',
    category: 'Phố cổ & Kiến trúc',
    rating: 4.9,
    reviewCount: 6800,
    estimatedDuration: '3 giờ',
    highlights: ['Tham quan 5 điểm', 'Đêm đèn lồng'],
  },
];

const SUGGESTED_PLANS = [
  {
    id: 'plan-1',
    title: '1 ngày khám phá Kinh thành Thăng Long',
    region: 'Hà Nội',
    route: 'Văn Miếu → Hoàng thành Thăng Long → Bảo tàng Lịch sử',
    siteKeywords: ['văn miếu', 'hoàng thành', 'bảo tàng lịch sử'],
    duration: '5 giờ • 3 điểm',
    estimatedCost: 'Từ ₫ 210,000 / người',
    tag: 'Lịch trình phổ biến',
    lunchSuggestion: 'Gợi ý nghỉ trưa tại khu vực Ba Đình - Điện Biên Phủ (bún chả, phở cuốn Trúc Bạch) trước khi di chuyển sang Bảo tàng Lịch sử.',
  },
  {
    id: 'plan-2',
    title: 'Nửa ngày dạo quanh Hồ Gươm & Phố Cổ',
    region: 'Hà Nội',
    route: 'Nhà tù Hỏa Lò → Chùa Trấn Quốc',
    siteKeywords: ['hỏa lò', 'trấn quốc'],
    duration: '3 giờ • 2 điểm',
    estimatedCost: 'Từ ₫ 50,000 / người',
    tag: 'Tiết kiệm',
    lunchSuggestion: 'Kết hợp thưởng thức cà phê trứng phố cổ hoặc bánh tôm Hồ Tây vào buổi chiều.',
  },
];

const UPCOMING_FESTIVALS = [
  {
    id: 'fest-1',
    name: 'Lễ hội Gò Đống Đa',
    date: 'Mùng 5 Tết Âm lịch',
    location: 'Công viên Văn hóa Đống Đa, Hà Nội',
    description: 'Lễ hội truyền thống kỷ niệm chiến thắng Ngọc Hồi - Đống Đa của Hoàng đế Quang Trung với rước kiệu, múa rồng và diễn sử thi.',
    image: 'local:van_mieu',
    meaning: 'Tôn vinh tinh thần quật khởi, lòng yêu nước và chiến công hiển hách mùa xuân Kỷ Dậu 1789 của nghĩa quân Tây Sơn.',
    schedule: [
      '06:30 - 08:00: Lễ dâng hương và rước kiệu truyền thống quanh khu vực gò',
      '08:30 - 10:00: Màn trống hội Thăng Long, múa rồng và sử thi tái hiện chiến thắng',
      '10:30 - 16:00: Các trò chơi dân gian (cờ người, đấu vật, viết thư pháp)',
    ],
    videos: [
      { id: '0S1gN3q6S40', title: 'Chương trình khai hội Gò Đống Đa | VTV24' },
      { id: 'Ln_2UBYsT64', title: 'Tìm hiểu lịch sử Gò Đống Đa' },
    ],
  },
  {
    id: 'fest-2',
    name: 'Lễ hội Chùa Hương',
    date: 'Mùng 6/1 - Hết tháng 3 ÂL',
    location: 'Khu di tích Hương Sơn, Mỹ Đức, Hà Nội',
    description: 'Lễ hội hành hương lớn bậc nhất miền Bắc kết hợp du ngoạn suối Yến thơ mộng và chiêm bái động Hương Tích.',
    image: 'local:chua_tran_quoc',
    meaning: 'Cầu bình an, sức khỏe đầu năm mới và chiêm ngưỡng cảnh quan thiên nhiên kỳ vĩ vùng sơn thủy Hương Sơn.',
    schedule: [
      '07:00 - 09:00: Khai hội tại chùa Thiên Trù với nghi lễ dâng hương cầu quốc thái dân an',
      '09:30 - 12:00: Đi đò dọc suối Yến và leo núi vào động Hương Tích ("Nam thiên đệ nhất động")',
      '13:30 - 16:30: Tham quan chùa Giải Oan, đền Trình Ngũ Nhạc',
    ],
    videos: [
      { id: 'r9h-3qVVceM', title: 'Toàn cảnh Lễ hội Chùa Hương & suối Yến' },
      { id: 'p4EZG9HP0eY', title: 'Không khí Đại lễ Chùa Hương' },
    ],
  },
  {
    id: 'fest-3',
    name: 'Lễ hội Cổ Loa',
    date: 'Mùng 6 - 16 tháng Giêng ÂL',
    location: 'Khu di tích Thành Cổ Loa, Đông Anh, Hà Nội',
    description: 'Lễ hội tưởng nhớ Đức vua An Dương Vương dựng nước Âu Lạc với nghi thức rước bát bửu và hội thi bắn nỏ truyền thống.',
    image: 'local:hoang_thanh',
    meaning: 'Gìn giữ ký ức lịch sử thời kỳ dựng nước Âu Lạc và tinh thần thượng võ của người Việt cổ.',
    schedule: [
      '07:30 - 09:30: Rước kiệu từ 8 làng (Bát xã Loa thành) về Đền Thượng',
      '10:00 - 11:30: Tế lễ cổ truyền và đọc chúc văn tưởng nhớ An Dương Vương',
      '13:30 - 17:00: Hội thi bắn nỏ, đấu vật cổ truyền và hát chèo sân đình',
    ],
    videos: [
      { id: 'mjLAjGxaVfk', title: 'Lễ hội Cổ Loa - Đông Anh, Hà Nội' },
      { id: 'E2hJJprUh2s', title: 'Câu chuyện lịch sử Thành Cổ Loa' },
    ],
  },
  {
    id: 'fest-4',
    name: 'Lễ hội Gióng Đền Sóc & Phù Đổng',
    date: 'Mùng 6/1 & Mùng 9/4 ÂL',
    location: 'Sóc Sơn & Gia Lâm, Hà Nội',
    description: 'Di sản văn hóa phi vật thể đại diện của nhân loại được UNESCO vinh danh, tái hiện truyền thuyết Thánh Gióng đánh giặc Ân.',
    image: 'local:lang_bac_2',
    meaning: 'Biểu tượng bất diệt của lòng yêu nước, sức mạnh đoàn kết chống giặc ngoại xâm của dân tộc Việt Nam.',
    schedule: [
      '06:00 - 08:30: Lễ khai quang và rước 8 lễ vật truyền thống (hoa tre, ngà voi, cỏ voi...)',
      '09:00 - 11:30: Nghi thức tế lễ tại Đền Thượng và diễn trận đánh giặc Ân (tại Phù Đổng)',
      '14:00 - 17:00: Biểu diễn nghệ thuật dân gian và hội vật truyền thống',
    ],
    videos: [
      { id: 'tbM9X6oqit4', title: 'Lễ hội Gióng Phù Đổng - Di sản UNESCO' },
      { id: 'CtBdgihZVPU', title: 'Không khí Lễ hội Gióng Đền Sóc' },
    ],
  },
  {
    id: 'fest-5',
    name: 'Không gian Văn hóa Phố đi bộ Hồ Gươm',
    date: 'Thứ 6 - Chủ nhật hàng tuần',
    location: 'Quanh Hồ Hoàn Kiếm, Hà Nội',
    description: 'Chuỗi hoạt động văn hóa, âm nhạc dân tộc (Ca trù, Xẩm, Chèo), trò chơi dân gian và triển lãm di sản giữa lòng Thủ đô.',
    image: 'local:ho_guom_1',
    meaning: 'Tạo không gian giao lưu văn hóa cộng đồng, kết nối di sản truyền thống với nhịp sống hiện đại của người dân Hà Nội.',
    schedule: [
      '19:00 - 20:30: Biểu diễn hát Xẩm, Ca trù tại khu vực tượng đài Lý Thái Tổ / Đền Ngọc Sơn',
      '19:30 - 21:30: Trò chơi dân gian (ô ăn quan, nhảy dây, kéo co) cùng các nhóm sinh viên',
      '20:00 - 22:00: Triển lãm ảnh di sản và nghệ thuật đường phố quanh bờ hồ',
    ],
    videos: [
      { id: 'J4AQ-7YMB3Q', title: 'Toàn cảnh Không gian Văn hóa Phố đi bộ Hồ Gươm' },
      { id: 'Rutw4KO_EiA', title: 'Văn hóa đường phố cuối tuần tại Hồ Gươm' },
    ],
  },
];

const CULTURAL_CUSTOMS = [
  {
    id: 'cust-1',
    title: 'Tục xin chữ đầu xuân tại Văn Miếu',
    region: 'Hà Nội',
    meaning: 'Thể hiện truyền thống tôn sư trọng đạo, hiếu học và ước vọng bình an, đỗ đạt trong năm mới.',
  },
  {
    id: 'cust-2',
    title: 'Nghệ thuật Ca Trù Thăng Long',
    region: 'Bắc Bộ',
    meaning: 'Di sản văn hóa phi vật thể UNESCO kết hợp giữa thơ ca, tiếng đàn đáy và phách trúc tinh tế.',
  },
  {
    id: 'cust-3',
    title: 'Nhã nhạc Cung đình Huế',
    region: 'Cố đô Huế',
    meaning: 'Loại hình âm nhạc bác học biểu diễn trong các dịp đại lễ triều Nguyễn, mang giá trị nghi lễ trang trọng.',
  },
];

const MOCK_ARTIFACTS: CulturalArtifact[] = [
  {
    id: 'art-01',
    name: 'Trống đồng Ngọc Lũ',
    code: 'TRONG_DONG_NGOC_LU',
    category: 'Đồ đồng Đông Sơn',
    epoch: 'Thế kỷ II - III TCN',
    originLocation: 'Hà Nam, Việt Nam',
    description:
      'Bảo vật quốc gia đỉnh cao của nghệ thuật đúc đồng Đông Sơn với hoa văn chim Lạc, thuyền chiến tinh xảo.',
    images: ['local:trong_dong'],
  },
  {
    id: 'art-02',
    name: 'Bình Gốm Chu Đậu Hoa Lam',
    code: 'BINH_GOM_CHU_DAU',
    category: 'Gốm sứ cổ truyền',
    epoch: 'Thế kỷ XV (Thời Lê sơ)',
    originLocation: 'Hải Dương, Việt Nam',
    description:
      'Dòng gốm đạo danh tiếng bậc nhất Việt Nam với men tro trấu tự nhiên và nét vẽ phóng khoáng.',
    images: ['local:gom_chu_dau'],
  },
  {
    id: 'art-03',
    name: 'Tượng Phật Bà Quan Âm Nghìn Mắt Nghìn Tay',
    code: 'TUONG_QUAN_AM_BUT_THAP',
    category: 'Điêu khắc gỗ cổ',
    epoch: 'Thế kỷ XVII (Năm 1656)',
    originLocation: 'Chùa Bút Tháp, Bắc Ninh',
    description:
      'Kiệt tác điêu khắc gỗ thời Lê Trung Hưng với 42 cánh tay lớn và hàng trăm cánh tay nhỏ tỏa hào quang tinh xảo.',
    images: ['local:quan_am'],
  },
];

const QUICK_SEARCH_PLACES = [
  'Hà Nội',
  'Ninh Bình',
  'Huế',
  'Hội An',
  'Đà Nẵng',
  'TP.HCM',
  'Đà Lạt',
];

export const HomeScreen = ({ navigation }: any) => {
  const [artifacts, setArtifacts] = useState<CulturalArtifact[]>(MOCK_ARTIFACTS);
  const [sites, setSites] = useState<HeritageSite[]>(MOCK_SITES);
  const [festivals, setFestivals] = useState(UPCOMING_FESTIVALS);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [placeQuery, setPlaceQuery] = useState('');

  const handleAiPlaceSearch = (customQuery?: string) => {
    const q = (customQuery ?? placeQuery).trim();
    if (!q) return;
    setPlaceQuery('');
    navigation.navigate('PlaceSearchDetail', {
      initialQuery: q,
      sites,
    });
  };

  useEffect(() => {
    loadFeaturedArtifacts();
    loadFeaturedSites();
    loadFestivals();
  }, []);

  const loadFestivals = async () => {
    try {
      const res = await siteApi.getFestivals();
      if (res?.data?.length) {
        setFestivals(res.data as any);
      }
    } catch {
      // Giữ UPCOMING_FESTIVALS khi offline
    }
  };

  const inferRegion = (address?: string): string => {
    if (!address) return 'Hà Nội';
    if (address.includes('Ninh Bình')) return 'Ninh Bình';
    if (address.includes('Huế')) return 'Huế';
    if (address.includes('Hội An')) return 'Hội An';
    return 'Hà Nội';
  };

  const findLocalMatch = (name: string) => {
    const n = name.toLowerCase().trim();
    return MOCK_SITES.find(
      m => m.name.toLowerCase().includes(n) || n.includes(m.name.toLowerCase())
    );
  };

  const loadFeaturedSites = async () => {
    try {
      const res = await siteApi.getAll();
      if (res?.data?.length) {
        const matchedLocalIds = new Set<string>();
        const enriched = res.data.map(site => {
          const local = findLocalMatch(site.name);
          if (local) {
            matchedLocalIds.add(local.id);
          }
          return {
            ...local,
            ...site,
            coverImage: local ? local.coverImage : site.coverImage,
            gallery: local?.gallery || site.gallery,
            region: site.region || local?.region || inferRegion(site.address),
            category: site.category || local?.category || 'Di tích lịch sử',
            ticketPrice: site.ticketPrice || local?.ticketPrice || 'Miễn phí',
          };
        });
        const merged = [
          ...enriched,
          ...MOCK_SITES.filter(m => !matchedLocalIds.has(m.id)),
        ];
        setSites(merged);
      }
    } catch {
      // Giữ MOCK_SITES khi chưa có dữ liệu từ server
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredSites = selectedRegion
    ? sites.filter(s => s.region === selectedRegion)
    : sites;

  const mapArtifactImage = (art: CulturalArtifact): string => {
    if (art.images?.[0]?.startsWith('local:')) {
      return art.images[0];
    }
    const code = (art.code || '').toUpperCase();
    const name = (art.name || '').toLowerCase();
    if (code.includes('TRONG_DONG') || name.includes('trống đồng')) return 'local:trong_dong';
    if (code.includes('GOM') || name.includes('gốm')) return 'local:gom_chu_dau';
    if (code.includes('QUAN_AM') || name.includes('quan âm')) return 'local:quan_am';
    return art.images?.[0] || 'local:trong_dong';
  };

  const loadFeaturedArtifacts = async () => {
    setLoading(true);
    try {
      const response = await artifactApi.getAll();
      if (response?.data?.length) {
        setArtifacts(
          response.data.map(art => ({
            ...art,
            images: [mapArtifactImage(art)],
          }))
        );
      } else {
        setArtifacts(MOCK_ARTIFACTS);
      }
    } catch (e) {
      console.log('[HomeScreen] Dùng dữ liệu hiện vật cục bộ:', e);
      setArtifacts(prev => (prev.length > 0 ? prev : MOCK_ARTIFACTS));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="Di Sản & Văn Hóa Việt"
        subtitle="Di tích, lễ hội, phong tục & hành trình khám phá"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <PlaceSearchButton onPress={() => navigation.navigate('TravelSearch')} />

        {/* Banner Gợi ý Du lịch & Ẩm thực tự động theo nhu cầu */}
        <TouchableOpacity
          style={styles.recommendBanner}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('SmartRecommend', {
              sites,
              initialRegion: selectedRegion || 'Hà Nội',
            })
          }
        >
          <View style={styles.recommendBadge}>
            <Text style={styles.recommendBadgeText}>✨ TRỢ LÝ GỢI Ý AI</Text>
          </View>
          <Text style={styles.recommendTitle}>
            Gợi ý Du lịch & Ăn uống theo nhu cầu
          </Text>
          <Text style={styles.recommendSubtitle}>
            Chọn sở thích, ngân sách, gu ăn uống — tự động đề xuất điểm tham quan, quán ngon & lịch trình chi tiết.
          </Text>
          <View style={styles.recommendCta}>
            <Text style={styles.recommendCtaText}>Khám phá gợi ý ngay →</Text>
          </View>
        </TouchableOpacity>

        {/* Section 1: Bạn muốn đi đâu chơi? */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Bạn muốn đi đâu chơi?</Text>
          <TouchableOpacity
            onPress={() => {
              if (selectedRegion) {
                navigation.navigate('MapTab', {
                  routeSites: filteredSites,
                  focusRegion: selectedRegion,
                  focusCenter:
                    filteredSites[0]?.coordinates ||
                    getRegionDefaultCoordinates(selectedRegion),
                });
              } else {
                navigation.navigate('MapTab');
              }
            }}
          >
            <Text style={styles.seeMoreText}>Xem bản đồ</Text>
          </TouchableOpacity>
        </View>

        {/* Thanh tìm kiếm bất kỳ địa danh nào tích hợp AI */}
        <View style={styles.aiSearchContainer}>
          <View style={styles.aiSearchRow}>
            <View style={styles.aiSearchInputWrap}>
              <Text style={styles.aiSearchIcon}>🔍</Text>
              <TextInput
                style={styles.aiSearchInput}
                placeholder="Tra cứu "
                placeholderTextColor="#9A8C82"
                value={placeQuery}
                onChangeText={setPlaceQuery}
                returnKeyType="search"
                onSubmitEditing={() => handleAiPlaceSearch()}
              />
              {placeQuery.length > 0 && (
                <TouchableOpacity
                  onPress={() => setPlaceQuery('')}
                  style={styles.aiSearchClear}
                >
                  <Text style={styles.aiSearchClearText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={[
                styles.aiSearchBtn,
                !placeQuery.trim() && styles.aiSearchBtnMuted,
              ]}
              activeOpacity={0.85}
              onPress={() => handleAiPlaceSearch()}
            >
              <Text style={styles.aiSearchBtnText}>✨ Tìm kiếm</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickSearchRow}
          >
            {QUICK_SEARCH_PLACES.map(name => (
              <TouchableOpacity
                key={name}
                style={styles.quickSearchChip}
                activeOpacity={0.8}
                onPress={() => handleAiPlaceSearch(name)}
              >
                <Text style={styles.quickSearchText}>📍 {name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <FlatList
          data={REGIONS}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => {
            const isActive = selectedRegion === item.name;
            return (
              <TouchableOpacity
                style={[styles.regionCard, isActive && styles.regionCardActive]}
                activeOpacity={0.85}
                onPress={() =>
                  setSelectedRegion(prev => (prev === item.name ? null : item.name))
                }
              >
                <Image source={getImageSource(item.image)} style={styles.regionImage} />
                <View style={styles.regionOverlay}>
                  <Text style={styles.regionName}>{item.name}</Text>
                  <Text style={styles.regionSub}>{item.subtitle}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />

        {/* Section 2: Các hoạt động & Giá vé nổi bật */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>
            {selectedRegion ? `Điểm nổi bật tại ${selectedRegion}` : 'Các điểm tham quan nổi bật'}
          </Text>
          {selectedRegion && (
            <TouchableOpacity onPress={() => setSelectedRegion(null)}>
              <Text style={styles.seeMoreText}>Tất cả</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={filteredSites}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.siteCard}
              activeOpacity={0.9}
              onPress={() => navigation.navigate('ArtifactDetail', { site: item })}
            >
              <View style={styles.siteImageWrapper}>
                <Image source={getImageSource(item.coverImage)} style={styles.siteImage} />
                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => toggleFavorite(item.id)}
                >
                  <Text style={[styles.heartIcon, favorites[item.id] && { color: '#E74C3C' }]}>
                    {favorites[item.id] ? '♥' : '♡'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.siteBody}>
                <Text style={styles.siteMeta} numberOfLines={1}>
                  {item.category || 'Di tích'} • {item.region || 'Việt Nam'}
                </Text>
                <Text style={styles.siteTitle} numberOfLines={2}>
                  {item.name}
                </Text>

                {item.highlights && item.highlights.length > 0 && (
                  <View style={styles.tagRow}>
                    {item.highlights.slice(0, 2).map((tag, idx) => (
                      <View key={idx} style={styles.tagChip}>
                        <Text style={styles.tagChipText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                )}

                <Text style={styles.ratingText}>
                  ★ {item.rating || 4.8}/5{' '}
                  <Text style={styles.reviewCountText}>
                    ({item.reviewCount ? `${(item.reviewCount / 1000).toFixed(1)}K` : '500+'}) •{' '}
                    {item.estimatedDuration || '60 phút'}
                  </Text>
                </Text>

                <Text style={styles.priceText}>
                  {item.ticketPrice || 'Miễn phí'}
                </Text>

                {item.discountNote && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText} numberOfLines={1}>
                      {item.discountNote}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Lịch trình gợi ý khám phá */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Lịch trình gợi ý khám phá</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('TripBuilder', { sites })}
          >
            <Text style={styles.seeMoreText}>+ Tự tạo lịch trình</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.planList}>
          {SUGGESTED_PLANS.map(plan => {
            const matchedSites = plan.siteKeywords
              .map(kw => sites.find(s => s.name.toLowerCase().includes(kw)))
              .filter((s): s is HeritageSite => !!s);

            return (
              <TouchableOpacity
                key={plan.id}
                style={styles.planCard}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('ItineraryDetail', {
                    plan: {
                      id: plan.id,
                      title: plan.title,
                      region: plan.region,
                      durationLabel: plan.duration,
                      startHour: 8,
                      startMinute: 30,
                      estimatedCost: plan.estimatedCost,
                      tag: plan.tag,
                      lunchSuggestion: plan.lunchSuggestion,
                      sites: matchedSites.length ? matchedSites : sites.slice(0, 3),
                    },
                  })
                }
              >
                <View style={styles.planTopRow}>
                  <View style={styles.planBadge}>
                    <Text style={styles.planBadgeText}>{plan.tag}</Text>
                  </View>
                  <Text style={styles.planDuration}>{plan.duration}</Text>
                </View>
                <Text style={styles.planTitle}>{plan.title}</Text>
                <Text style={styles.planRoute}>{plan.route}</Text>
                <View style={styles.planFooter}>
                  <Text style={styles.planCost}>{plan.estimatedCost}</Text>
                  <Text style={styles.planAction}>Xem timeline →</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Lễ hội & Sự kiện văn hóa Hà Nội */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Lễ hội & Sự kiện văn hóa Hà Nội</Text>
          <TouchableOpacity onPress={() => navigation.navigate('MapTab')}>
            <Text style={styles.seeMoreText}>Xem bản đồ</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={festivals}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.festivalCard}
              activeOpacity={0.88}
              onPress={() => navigation.navigate('ArtifactDetail', { festival: item })}
            >
              <Image source={getImageSource(item.image)} style={styles.festivalImage} />
              <View style={styles.festivalBody}>
                <View style={styles.festivalDateBadge}>
                  <Text style={styles.festivalDateText}>{item.date}</Text>
                </View>
                <Text style={styles.festivalTitle} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.festivalLocation} numberOfLines={1}>
                  {item.location}
                </Text>
                <Text style={styles.festivalDesc} numberOfLines={2}>
                  {item.description}
                </Text>
                <Text style={styles.festivalLink}>Xem lịch trình & ý nghĩa →</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Phong tục & Truyền thống */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Phong tục & Truyền thống</Text>
        </View>
        <View style={styles.customList}>
          {CULTURAL_CUSTOMS.map(item => (
            <View key={item.id} style={styles.customCard}>
              <View style={styles.customHeader}>
                <Text style={styles.customTitle}>{item.title}</Text>
                <Text style={styles.customRegion}>{item.region}</Text>
              </View>
              <Text style={styles.customMeaning}>{item.meaning}</Text>
            </View>
          ))}
        </View>

        {/* Thư viện Kiến thức & Hiện vật */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Thư viện Kiến thức & Hiện vật</Text>
        </View>

        {loading ? (
          <ActivityIndicator color="#8B1E1E" style={{ marginVertical: 20 }} />
        ) : (
          <FlatList
            data={artifacts}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.artifactList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.artifactCard}
                onPress={() => navigation.navigate('ArtifactDetail', { artifact: item })}
              >
                <Image source={getImageSource(item.images[0])} style={styles.artifactImage} />
                <View style={styles.artifactInfo}>
                  <Text style={styles.artifactEpoch}>{item.epoch}</Text>
                  <Text style={styles.artifactName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.artifactCategory}>{item.category}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  planList: {
    paddingHorizontal: 16,
    gap: 10,
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 2,
  },
  planTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  planBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  planBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },
  planDuration: {
    fontSize: 11,
    color: '#7C6E65',
    fontWeight: '600',
  },
  planTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
  },
  planRoute: {
    fontSize: 12,
    color: '#5C4D42',
    marginTop: 4,
  },
  planFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE2',
  },
  planCost: {
    fontSize: 13,
    fontWeight: '800',
    color: '#8B1E1E',
  },
  planAction: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  festivalCard: {
    width: 240,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginHorizontal: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 3,
  },
  festivalImage: {
    width: '100%',
    height: 110,
    backgroundColor: '#EAE1D3',
  },
  festivalBody: {
    padding: 10,
  },
  festivalDateBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDF0EE',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
    marginBottom: 4,
  },
  festivalDateText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  festivalTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1B16',
  },
  festivalLocation: {
    fontSize: 11,
    color: '#7C6E65',
    marginTop: 3,
  },
  festivalDesc: {
    fontSize: 11,
    color: '#5C4D42',
    marginTop: 4,
    lineHeight: 16,
  },
  festivalLink: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B1E1E',
    marginTop: 6,
  },
  customList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  customCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#C8963E',
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  customTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
    flex: 1,
  },
  customRegion: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8B1E1E',
    backgroundColor: '#FDF3E7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  customMeaning: {
    fontSize: 12,
    color: '#5C4D42',
    lineHeight: 18,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 18,
    marginBottom: 10,
  },
  seeMoreText: {
    fontSize: 13,
    color: '#8B1E1E',
    fontWeight: '600',
  },
  horizontalList: {
    paddingHorizontal: 12,
  },
  regionCard: {
    width: 120,
    height: 155,
    borderRadius: 12,
    marginHorizontal: 5,
    overflow: 'hidden',
    backgroundColor: '#EAE1D3',
    elevation: 3,
  },
  regionCardActive: {
    borderWidth: 2.5,
    borderColor: '#8B1E1E',
  },
  regionImage: {
    width: '100%',
    height: '100%',
  },
  regionOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  regionName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  regionSub: {
    color: '#F4ECE1',
    fontSize: 11,
    marginTop: 1,
  },
  siteCard: {
    width: 225,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginHorizontal: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 3,
  },
  siteImageWrapper: {
    position: 'relative',
  },
  siteImage: {
    width: '100%',
    height: 132,
    backgroundColor: '#EAE1D3',
  },
  heartButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 16,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  siteBody: {
    padding: 10,
  },
  siteMeta: {
    fontSize: 11,
    color: '#7C6E65',
  },
  siteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 3,
    minHeight: 38,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 6,
  },
  tagChip: {
    backgroundColor: '#F5F2ED',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagChipText: {
    fontSize: 10,
    color: '#5C4D42',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D97706',
    marginTop: 6,
  },
  reviewCountText: {
    fontWeight: '400',
    color: '#7C6E65',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2A1B16',
    marginTop: 6,
  },
  discountBadge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E74C3C',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: '#FFF5F5',
  },
  discountText: {
    fontSize: 10,
    color: '#C0392B',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#33261D',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  catCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 4,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 2,
  },
  catIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A3B32',
  },
  artifactList: {
    paddingHorizontal: 12,
  },
  artifactCard: {
    width: 200,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginHorizontal: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 3,
  },
  artifactImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#EAE1D3',
  },
  artifactInfo: {
    padding: 10,
  },
  artifactEpoch: {
    fontSize: 10,
    color: '#8B1E1E',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  artifactName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 2,
  },
  artifactCategory: {
    fontSize: 12,
    color: '#7C6E65',
    marginTop: 2,
  },
  recommendBanner: {
    marginHorizontal: 16,
    marginTop: 14,
    backgroundColor: '#8B1E1E',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#C8963E',
    elevation: 4,
    shadowColor: '#8B1E1E',
    shadowOpacity: 0.22,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  recommendBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 248, 231, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(200, 150, 62, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginBottom: 8,
  },
  recommendBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFE7B3',
    letterSpacing: 0.5,
  },
  recommendTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  recommendSubtitle: {
    fontSize: 12.5,
    color: '#F5E6D3',
    marginTop: 5,
    lineHeight: 18,
  },
  recommendCta: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#C8963E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  recommendCtaText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  aiSearchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  aiSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiSearchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.2,
    borderColor: '#E4D6BE',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 44,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  aiSearchIcon: {
    fontSize: 15,
    marginRight: 6,
  },
  aiSearchInput: {
    flex: 1,
    fontSize: 13,
    color: '#2A1B16',
    paddingVertical: 0,
  },
  aiSearchClear: {
    padding: 4,
  },
  aiSearchClearText: {
    fontSize: 13,
    color: '#8E827A',
    fontWeight: '700',
  },
  aiSearchBtn: {
    backgroundColor: '#8B1E1E',
    height: 44,
    paddingHorizontal: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  aiSearchBtnMuted: {
    backgroundColor: '#B56363',
  },
  aiSearchBtnText: {
    color: '#FFF8E7',
    fontSize: 12.5,
    fontWeight: '700',
  },
  quickSearchRow: {
    gap: 7,
    paddingTop: 9,
  },
  quickSearchChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8DCC4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
  },
  quickSearchText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#5C4B41',
  },
});
