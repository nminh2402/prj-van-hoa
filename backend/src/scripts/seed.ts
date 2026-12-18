import { db } from '../config/firebase';

const now = new Date().toISOString();

const sampleArtifacts = [
  {
    name: 'Trống đồng Ngọc Lũ',
    code: 'TRONG_DONG_NGOC_LU',
    category: 'Đồ đồng Văn hóa Đông Sơn',
    epoch: 'Thế kỷ II - III TCN',
    originLocation: 'Hà Nam, Việt Nam',
    description:
      'Bảo vật quốc gia đỉnh cao của nghệ thuật đúc đồng Đông Sơn. Mặt trống đúc nổi hình ngôi sao 14 cánh ở trung tâm tượng trưng cho mặt trời, bao quanh là các vành hoa văn hình chim Lạc bay, cảnh giã gạo, múa vũ trang và thuyền chiến tinh xảo.',
    images: ['local:trong_dong'],
    audioDurationSeconds: 180,
    tags: ['Bảo vật quốc gia', 'Đông Sơn', 'Đồ đồng'],
  },
  {
    name: 'Bình Gốm Chu Đậu Hoa Lam',
    code: 'BINH_GOM_CHU_DAU',
    category: 'Gốm sứ cổ truyền',
    epoch: 'Thế kỷ XV (Thời Lê sơ)',
    originLocation: 'Nam Sách, Hải Dương, Việt Nam',
    description:
      'Dòng gốm đạo danh tiếng bậc nhất Việt Nam với kỹ nghệ men tro trấu tự nhiên, họa tiết hoa lam chim thiên nga, hoa sen phóng khoáng đậm đà hồn Việt, từng xuất khẩu theo con đường tơ lụa trên biển.',
    images: ['local:gom_chu_dau'],
    audioDurationSeconds: 150,
    tags: ['Gốm Chu Đậu', 'Hoa lam', 'Lê sơ'],
  },
  {
    name: 'Tượng Phật Bà Quan Âm Nghìn Mắt Nghìn Tay',
    code: 'TUONG_PHAT_QUAN_AM_NGHIN_MAT',
    category: 'Điêu khắc gỗ cổ',
    epoch: 'Năm 1656 (Thời Hậu Lê)',
    originLocation: 'Chùa Bút Tháp, Bắc Ninh, Việt Nam',
    description:
      'Tuyệt tác điêu khắc gỗ sơn son thếp vàng của nghệ nhân Trương Thọ Nam. Tượng cao 3.7m với 11 đầu, 42 tay lớn và 952 tay nhỏ tạo thành vầng hào quang rực rỡ mang triết lý từ bi cứu khổ.',
    images: ['local:quan_am'],
    audioDurationSeconds: 210,
    tags: ['Chùa Bút Tháp', 'Bảo vật quốc gia', 'Phật giáo'],
  },
  {
    name: 'Trống Đồng Đông Sơn (Loại I Heger)',
    code: 'TRONG_DONG_DONG_SON',
    category: 'Đồ đồng Văn hóa Đông Sơn',
    epoch: 'Thế kỷ VII TCN - Thế kỷ I SCN',
    originLocation: 'Lưu vực sông Mã & sông Hồng, Việt Nam',
    description:
      'Biểu tượng tiêu biểu của nền văn minh lúa nước Việt cổ, thể hiện trình độ luyện kim đồng điêu luyện cùng tư duy thẩm mỹ phong phú qua các băng hoa văn hình học, chim Lạc và sinh hoạt cộng đồng.',
    images: ['local:trong_dong'],
    audioDurationSeconds: 150,
    tags: ['Đông Sơn', 'Văn minh Sông Hồng', 'Di sản'],
  },
  {
    name: 'Thạp Đồng Đào Thịnh',
    code: 'THAP_DONG_DAO_THINH',
    category: 'Đồ đồng Văn hóa Đông Sơn',
    epoch: 'Khoảng 2.500 - 2.000 năm cách ngày nay',
    originLocation: 'Trấn Yên, Yên Bái, Việt Nam',
    description:
      'Bảo vật Quốc gia cỡ lớn bậc nhất của văn hóa Đông Sơn (cao gần 1m), trên nắp đúc nổi 4 đôi tượng nam nữ giao hoan thể hiện tín ngưỡng phồn thực và khát vọng sinh sôi của cư dân nông nghiệp.',
    images: ['local:bao_tang_2'],
    audioDurationSeconds: 140,
    tags: ['Bảo vật quốc gia', 'Đông Sơn', 'Tín ngưỡng phồn thực'],
  },
  {
    name: 'Bia Tiến Sĩ Văn Miếu Quốc Tử Giám',
    code: 'BIA_TIEN_SI_VAN_MIEU',
    category: 'Di sản Tư liệu Thế giới',
    epoch: '1442 - 1779 (Thời Lê - Mạc)',
    originLocation: 'Văn Miếu - Quốc Tử Giám, Hà Nội',
    description:
      'Hệ thống 82 tấm bia đá đặt trên lưng rùa đá khắc tên 1.304 vị Tiến sĩ đỗ đạt qua các khoa thi Nho học, là minh chứng sống động cho truyền thống hiếu học và trọng dụng hiền tài của dân tộc.',
    images: ['local:van_mieu_2'],
    audioDurationSeconds: 165,
    tags: ['UNESCO', 'Văn Miếu', 'Hiếu học'],
  },
  {
    name: 'Ấn Vàng Hoàng Đế Chi Bảo',
    code: 'HOANG_DE_CHI_BAO',
    category: 'Cổ vật Cung đình Triều Nguyễn',
    epoch: 'Năm 1823 (Đời vua Minh Mạng)',
    originLocation: 'Kinh đô Huế, Việt Nam',
    description:
      'Kim bảo lớn và nặng nhất triều Nguyễn (nặng 10,78 kg vàng ròng), đúc hình rồng uốn khúc làm quai, từng được sử dụng trong các đại lễ trọng đại và công việc quốc gia của vương triều Nguyễn.',
    images: ['local:dai_noi_hue'],
    audioDurationSeconds: 155,
    tags: ['Triều Nguyễn', 'Cố đô Huế', 'Kim bảo'],
  },
  {
    name: 'Chuông Đồng Cổ Chùa Thầy',
    code: 'CHUONG_DONG_CHUA_THAY',
    category: 'Đồ thờ & Điêu khắc đồng cổ',
    epoch: 'Thời Lý - Hậu Lê',
    originLocation: 'Quốc Oai, Hà Nội, Việt Nam',
    description:
      'Quả chuông đồng cổ chạm khắc tinh xảo hoa văn rồng mây, lá đề và bài minh chữ Hán ghi lại lịch sử tu bổ ngôi cổ tự gắn với Thiền sư Từ Đạo Hạnh.',
    images: ['local:chua_tran_quoc'],
    audioDurationSeconds: 130,
    tags: ['Phật giáo', 'Đồ đồng cổ', 'Hà Nội'],
  },
  {
    name: 'Đĩa Gốm Hoa Lam Xuất Khẩu',
    code: 'DIA_GOM_HOA_LAM',
    category: 'Gốm sứ cổ truyền',
    epoch: 'Thế kỷ XV - XVI',
    originLocation: 'Làng gốm Chu Đậu & Bát Tràng, Việt Nam',
    description:
      'Dòng đĩa gốm cỡ lớn vẽ lam coban dưới men trắng ngà với đề tài hoa cúc, chim phượng và phong cảnh sơn thủy, phản ánh thời kỳ hoàng kim của nghề gốm thủ công Việt Nam.',
    images: ['local:bat_trang_2'],
    audioDurationSeconds: 135,
    tags: ['Gốm hoa lam', 'Làng nghề', 'Thủ công mỹ nghệ'],
  },
];

const sampleSites = [
  {
    matchKeyword: 'văn miếu',
    name: 'Văn Miếu - Quốc Tử Giám',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    coordinates: { latitude: 21.0285, longitude: 105.8355 },
    description:
      'Được xây dựng từ năm 1070 dưới thời vua Lý Thánh Tông, Văn Miếu - Quốc Tử Giám là trường đại học đầu tiên của Việt Nam, nơi đào tạo hàng nghìn bậc hiền tài cho đất nước suốt hơn 700 năm.',
    architectureNote:
      'Quần thể kiến trúc mang đậm dấu ấn phong kiến thời Lý - Lê với 5 khu vực đối xứng qua trục thần đạo: Văn Miếu Môn, Đại Trung Môn, Khuê Văn Các, Giếng Thiên Quang và khu Thái Học.',
    interestingFacts: [
      '82 tấm Bia Tiến sĩ đặt trên lưng rùa đá đã được UNESCO ghi danh là Di sản Tư liệu Thế giới.',
      'Khuê Văn Các (xây năm 1805) được chọn làm biểu tượng chính thức của Thủ đô Hà Nội.',
      'Vào mỗi dịp đầu xuân hay trước kỳ thi lớn, học sinh thường đến đây xin chữ cầu may mắn.',
    ],
    coverImage: 'local:van_mieu',
    gallery: [
      'local:van_mieu',
      'local:van_mieu_2',
      'local:van_mieu_3',
      'local:van_mieu_4',
      'local:van_mieu_5',
      'local:van_mieu_6',
      'local:van_mieu_7',
      'local:van_mieu_8',
      'local:van_mieu_9',
    ],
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
        comment:
          '82 tấm Bia Tiến sĩ trên lưng rùa đá rất uy nghiêm. Mình đi buổi sáng sớm nên mát mẻ, chụp ảnh Khuê Văn Các cực đẹp.',
      },
      {
        id: 'vm-2',
        author: 'Phạm Đức Mạnh',
        date: '2026-11-15',
        rating: 4.8,
        label: 'Hài lòng',
        comment:
          'Không gian yên tĩnh giữa lòng Hà Nội, nhiều cây cổ thụ. Các bạn sinh viên nhớ mang thẻ để được giảm giá vé.',
      },
      {
        id: 'vm-3',
        author: 'Đỗ Khánh Linh',
        date: '2026-11-08',
        rating: 5.0,
        label: 'Hài lòng',
        comment:
          'Rất ý nghĩa khi đưa các em nhỏ tới tìm hiểu truyền thống hiếu học của cha ông.',
      },
    ],
  },
  {
    matchKeyword: 'hỏa lò',
    name: 'Di tích Nhà tù Hỏa Lò',
    address: 'Số 1 Hỏa Lò, Trần Hưng Đạo, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0253, longitude: 105.8465 },
    description:
      'Được thực dân Pháp xây dựng năm 1896 trên đất làng Phụ Khánh xưa, Nhà tù Hỏa Lò là chứng tích lịch sử sống động về ý chí kiên cường của các chiến sĩ yêu nước Việt Nam.',
    architectureNote:
      'Kiến trúc tường đá dày cao 4m bao quanh cùng hệ thống xà lim, phòng giam tập thể và máy chém cổ được bảo tồn nguyên vẹn giữa lòng phố thị.',
    interestingFacts: [
      'Từng được phi công Mỹ gọi bằng biệt danh "Hilton Hà Nội" trong thời kỳ chiến tranh.',
      'Cây bàng cổ thụ trong sân tù là nơi các tù nhân chính trị lấy lá, vỏ cây làm thuốc chữa bệnh.',
      'Nổi tiếng với tour trải nghiệm ban đêm "Đêm Thiêng Liêng" tái hiện lịch sử đầy xúc động.',
    ],
    coverImage: 'local:hoa_lo',
    gallery: [
      'local:hoa_lo',
      'local:hoa_lo_2',
      'local:hoa_lo_3',
      'local:hoa_lo_4',
      'local:hoa_lo_5',
      'local:hoa_lo_6',
      'local:hoa_lo_7',
      'local:hoa_lo_8',
      'local:hoa_lo_9',
    ],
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
        comment:
          'Tour Đêm Thiêng Liêng thực sự xúc động, ánh sáng và âm thanh tái hiện chân thực khiến mình nổi da gà.',
      },
      {
        id: 'hl-2',
        author: 'Vũ Ngọc Mai',
        date: '2026-11-11',
        rating: 5.0,
        label: 'Hài lòng',
        comment:
          'Nên thuê tai nghe thuyết minh ở quầy vé để nghe trọn vẹn câu chuyện về từng khu xà lim và cây bàng cổ thụ.',
      },
    ],
  },
  {
    matchKeyword: 'bảo tàng lịch sử',
    name: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
    address: 'Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0252, longitude: 105.8585 },
    description:
      'Nơi lưu giữ hơn 200.000 hiện vật, tài liệu quý giá phản ánh tiến trình lịch sử dân tộc Việt Nam từ thời tiền sử đến thời kỳ hiện đại.',
    architectureNote:
      'Công trình tiêu biểu cho phong cách kiến trúc Đông Dương (Indochine), kết hợp hài hòa giữa mái ngói bát giác truyền thống phương Đông và kết cấu phương Tây.',
    interestingFacts: [
      'Lưu giữ nhiều Bảo vật Quốc gia như Trống đồng Ngọc Lũ, Trống đồng Hoàng Hạ, Bia Võ Cạnh.',
      'Tòa nhà chính vốn là Bảo tàng Louis Finot được người Pháp xây dựng từ năm 1926.',
      'Hệ thống trưng bày được chia thành 5 giai đoạn lịch sử nối tiếp nhau rất dễ theo dõi.',
    ],
    coverImage: 'local:bao_tang_lich_su',
    gallery: [
      'local:bao_tang_lich_su',
      'local:bao_tang_2',
      'local:bao_tang_3',
      'local:bao_tang_4',
      'local:bao_tang_5',
      'local:bao_tang_6',
      'local:bao_tang_7',
      'local:bao_tang_8',
      'local:bao_tang_9',
    ],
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
        comment:
          'Tòa nhà kiến trúc Đông Dương rất đẹp, bên trong trưng bày Trống đồng Ngọc Lũ và nhiều cổ vật quý.',
      },
      {
        id: 'bt-2',
        author: 'Hoàng Gia Bảo',
        date: '2026-11-03',
        rating: 4.8,
        label: 'Hài lòng',
        comment:
          'Đi theo trình tự các phòng trưng bày từ thời tiền sử đến cận đại rất dễ hiểu, mát mẻ.',
      },
    ],
  },
  {
    matchKeyword: 'trấn quốc',
    name: 'Chùa Trấn Quốc - Hồ Tây',
    address: 'Đường Thanh Niên, Tây Hồ, Hà Nội',
    coordinates: { latitude: 21.0478, longitude: 105.8369 },
    description:
      'Ngôi chùa cổ nhất Thăng Long - Hà Nội với lịch sử hơn 1.500 năm, từng là trung tâm Phật giáo của kinh thành qua các triều đại Lý, Trần.',
    architectureNote:
      'Nổi bật với Bảo tháp Lục độ đài sen cao 15m gồm 11 tầng đối xứng, soi bóng xuống mặt nước Hồ Tây thơ mộng.',
    interestingFacts: [
      'Được xây dựng từ năm 541 dưới thời vua Lý Nam Đế với tên gọi ban đầu là chùa Khai Quốc.',
      'Trong khuôn viên có cây bồ đề quý được Tổng thống Ấn Độ tặng năm 1959, chiết từ cây bồ đề nơi Đức Phật thành đạo.',
      'Là một trong những điểm ngắm hoàng hôn đẹp nhất tại Hà Nội.',
    ],
    coverImage: 'local:chua_tran_quoc',
    gallery: [
      'local:chua_tran_quoc',
      'local:tran_quoc_2',
      'local:tran_quoc_3',
      'local:tran_quoc_4',
      'local:tran_quoc_5',
      'local:tran_quoc_6',
      'local:tran_quoc_7',
      'local:tran_quoc_8',
      'local:tran_quoc_9',
    ],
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
        comment:
          'Đến tầm 5 giờ chiều ngắm hoàng hôn trên Hồ Tây và Bảo tháp Lục độ đài sen cực kỳ bình yên.',
      },
    ],
  },
  {
    matchKeyword: 'hoàng thành',
    name: 'Hoàng thành Thăng Long',
    address: '19C Hoàng Diệu, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0348, longitude: 105.8402 },
    description:
      'Di sản Văn hóa Thế giới được UNESCO công nhận, là trung tâm quyền lực chính trị suốt 13 thế kỷ liên tiếp của các triều đại phong kiến Việt Nam.',
    architectureNote:
      'Gồm khu di tích khảo cổ 18 Hoàng Diệu và các công trình bề thế như Đoan Môn, Điện Kính Thiên, Hậu Lâu, Cột cờ Hà Nội.',
    interestingFacts: [
      'Sở hữu tầng văn hóa khảo cổ học chồng xếp liên tục hơn 1.300 năm — cực kỳ hiếm trên thế giới.',
      'Còn lưu giữ hầm chỉ huy Tác chiến D67 — nơi đưa ra nhiều quyết định lịch sử trong kháng chiến.',
      'Thường xuyên tổ chức triển lãm cổ vật và lễ hội văn hóa cung đình tái hiện.',
    ],
    coverImage: 'local:hoang_thanh',
    gallery: [
      'local:hoang_thanh',
      'local:hoang_thanh_2',
      'local:hoang_thanh_3',
      'local:hoang_thanh_4',
      'local:hoang_thanh_5',
      'local:hoang_thanh_6',
      'local:hoang_thanh_7',
      'local:hoang_thanh_8',
      'local:hoang_thanh_9',
    ],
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
        comment:
          'Cổng Đoan Môn lên ảnh rất cổ kính, cuối tuần hay có hoạt động trải nghiệm cho học sinh.',
      },
    ],
  },
  {
    matchKeyword: 'lăng chủ tịch',
    name: 'Lăng Chủ tịch Hồ Chí Minh (Quảng trường Ba Đình)',
    address: 'Số 2 Hùng Vương, Điện Biên, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0368, longitude: 105.8347 },
    description:
      'Công trình lịch sử – văn hóa đặc biệt tại Quảng trường Ba Đình, nơi lưu giữ thi hài Chủ tịch Hồ Chí Minh và gắn liền với Tuyên ngôn Độc lập 2/9/1945.',
    architectureNote:
      'Lăng cao 21.6m với 3 lớp kiến trúc mang dáng dấp ngôi nhà sàn truyền thống, ốp đá granite xám và trang trí các loại gỗ quý từ mọi miền Tổ quốc.',
    interestingFacts: [
      'Nghi lễ Thượng cờ lúc 6:00 sáng và Hạ cờ lúc 21:00 tối diễn ra trang nghiêm mỗi ngày.',
      'Ngay phía sau Lăng là Khu di tích Phủ Chủ tịch, Ao cá Bác Hồ và Nhà sàn gỗ giản dị.',
      'Khuôn viên trồng hơn 250 loài thực vật, hoa quý đại diện cho các vùng miền Việt Nam.',
    ],
    coverImage: 'local:lang_bac_1',
    gallery: [
      'local:lang_bac_1',
      'local:lang_bac_2',
      'local:lang_bac_3',
      'local:lang_bac_4',
      'local:lang_bac_5',
      'local:lang_bac_6',
      'local:lang_bac_7',
      'local:lang_bac_8',
      'local:lang_bac_9',
    ],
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
        comment:
          'Nên đi từ 6h sáng để xem lễ Thượng cờ rồi xếp hàng vào viếng Lăng luôn, rất trang nghiêm và xúc động.',
      },
      {
        id: 'lb-2',
        author: 'Trịnh Hồng Nhung',
        date: '2026-11-10',
        rating: 5.0,
        label: 'Hài lòng',
        comment:
          'Khuôn viên sạch đẹp, đi tiếp sang Nhà sàn Bác Hồ và Ao cá rất yên bình. Nhớ mặc trang phục chỉnh tề.',
      },
      {
        id: 'lb-3',
        author: 'Lý Văn Hùng',
        date: '2026-11-02',
        rating: 5.0,
        label: 'Hài lòng',
        comment:
          'Lần nào ra Hà Nội cũng đưa bố mẹ tới Quảng trường Ba Đình buổi tối hóng mát và xem lễ Hạ cờ.',
      },
    ],
  },
  {
    matchKeyword: 'hồ hoàn kiếm',
    name: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn',
    address: 'Phố Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0307, longitude: 105.8524 },
    description:
      'Trái tim văn hóa của Thủ đô Hà Nội gắn liền với truyền thuyết vua Lê Thái Tổ trả gươm thần cho Rùa Vàng, nổi bật với Cầu Thê Húc đỏ son và Tháp Rùa cổ kính.',
    architectureNote:
      'Quần thể Đền Ngọc Sơn tọa lạc trên đảo Ngọc giữa hồ, nối với bờ qua cầu Thê Húc uốn cong như con tôm và cổng Tháp Bút – Đài Nghiên mang đậm tư tưởng Nho học.',
    interestingFacts: [
      'Trong đền Ngọc Sơn còn lưu giữ tiêu bản cụ Rùa Hồ Gươm huyền thoại.',
      'Cuối tuần (từ tối thứ 6 đến hết Chủ nhật), khu vực quanh hồ trở thành Phố đi bộ sôi động.',
      'Cầu Thê Húc có nghĩa là "nơi đậu ánh sáng Mặt Trời buổi sớm mai".',
    ],
    coverImage: 'local:ho_guom_1',
    gallery: [
      'local:ho_guom_1',
      'local:ho_guom_2',
      'local:ho_guom_3',
      'local:ho_guom_4',
      'local:ho_guom_5',
      'local:ho_guom_6',
      'local:ho_guom_7',
      'local:ho_guom_8',
      'local:ho_guom_9',
    ],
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
        comment:
          'Tối cuối tuần đi dạo quanh hồ rất vui, cầu Thê Húc lên đèn đẹp và có nhiều tiết mục nhạc dân tộc.',
      },
    ],
  },
  {
    matchKeyword: 'bát tràng',
    name: 'Làng Gốm Cổ Truyền Bát Tràng',
    address: 'Xã Bát Tràng, Huyện Gia Lâm, Hà Nội',
    coordinates: { latitude: 20.9776, longitude: 105.9136 },
    description:
      'Làng nghề gốm sứ lâu đời bậc nhất Việt Nam bên bờ sông Hồng với hơn 500 năm lịch sử, nổi tiếng với men ngọc, men rạn và gốm hoa lam tinh xảo.',
    architectureNote:
      'Điểm nhấn mới là Bảo tàng Gốm Bát Tràng thiết kế mô phỏng 7 bàn xoay gốm khổng lồ uốn lượn bên cạnh khu làng cổ tường gạch rêu phong.',
    interestingFacts: [
      'Du khách có thể tự tay ngồi bàn xoay nặn gốm và vẽ trang trí sản phẩm mang về.',
      'Làng cổ Bát Tràng có những con ngõ nhỏ chỉ vừa một người đi, tường phơi đầy than tổ ong.',
      'Chợ gốm Bát Tràng bày bán hàng nghìn sản phẩm từ đồ thờ, ấm chén đến đồ trang trí.',
    ],
    coverImage: 'local:bat_trang_1',
    gallery: [
      'local:bat_trang_1',
      'local:bat_trang_2',
      'local:bat_trang_3',
      'local:bat_trang_4',
      'local:bat_trang_5',
      'local:bat_trang_6',
      'local:bat_trang_7',
      'local:bat_trang_8',
      'local:bat_trang_9',
    ],
    openingHours: '08:00 - 18:00',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Làng nghề truyền thống',
    rating: 4.7,
    reviewCount: 4100,
    estimatedDuration: '2.5 giờ',
    highlights: ['Trải nghiệm nặn gốm', 'Bảo tàng Gốm'],
    discountNote: 'Phí nặn gốm trải nghiệm từ ₫ 50,000',
    reviews: [],
  },
  {
    matchKeyword: 'tràng an',
    name: 'Quần thể Danh thắng Tràng An - Tam Cốc',
    address: 'Hoa Lư, Ninh Bình',
    coordinates: { latitude: 20.2506, longitude: 105.9367 },
    description:
      'Di sản hỗn hợp Văn hóa và Thiên nhiên Thế giới đầu tiên tại Đông Nam Á, kết hợp hài hòa giữa núi đá vôi karst hùng vĩ và dấu tích kinh đô Hoa Lư cổ.',
    architectureNote:
      'Hệ thống 31 thung lũng ngập nước thông nhau qua 48 hang động xuyên thủy kỳ ảo cùng các đền, phủ cổ kính ẩn mình bên sườn núi.',
    interestingFacts: [
      'Được mệnh danh là "Vịnh Hạ Long trên cạn" với những tuyến đò chèo tay yên bình.',
      'Từng được chọn làm bối cảnh quay chính cho bộ phim bom tấn Hollywood "Kong: Skull Island".',
      'Khu vực cố đô Hoa Lư gần đó là kinh đô đầu tiên của nhà nước phong kiến tập quyền Việt Nam.',
    ],
    coverImage: 'local:trang_an',
    gallery: [
      'local:trang_an',
      'local:trang_an_2',
      'local:trang_an_3',
      'local:trang_an_4',
      'local:trang_an_5',
      'local:trang_an_6',
      'local:trang_an_7',
      'local:trang_an_8',
      'local:trang_an_9',
    ],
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
    matchKeyword: 'đại nội',
    name: 'Đại Nội Kinh Thành Huế (Hoàng Thành)',
    address: 'Đường 23/8, Thuận Hòa, TP. Huế',
    coordinates: { latitude: 16.4698, longitude: 107.5784 },
    description:
      'Quần thể di tích Cố đô Huế – trung tâm chính trị và văn hóa của triều đại nhà Nguyễn (1802–1945) bên bờ sông Hương thơ mộng.',
    architectureNote:
      'Quy hoạch theo nguyên tắc phong thủy phương Đông với Ngọ Môn uy nghi, Điện Thái Hòa lợp ngói hoàng lưu ly và Tử Cấm Thành.',
    interestingFacts: [
      'Là di sản văn hóa thế giới đầu tiên của Việt Nam được UNESCO công nhận (năm 1993).',
      'Còn bảo tồn nghệ thuật Nhã nhạc Cung đình Huế — Di sản văn hóa phi vật thể đại diện của nhân loại.',
      'Sở hữu hơn 100 công trình kiến trúc cung đình được chạm trổ gỗ sơn son thếp vàng tinh xảo.',
    ],
    coverImage: 'local:dai_noi_hue',
    gallery: [
      'local:dai_noi_hue',
      'local:hue_2',
      'local:hue_3',
      'local:hue_4',
      'local:hue_5',
      'local:hue_6',
      'local:hue_7',
      'local:hue_8',
      'local:hue_9',
    ],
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
        comment:
          'Đại Nội rất rộng, kiến trúc cung đình uy nghiêm. Nên dành ít nhất nửa buổi để đi hết.',
      },
    ],
  },
  {
    matchKeyword: 'hội an',
    name: 'Phố Cổ Hội An & Chùa Cầu',
    address: 'Phường Minh An, TP. Hội An, Quảng Nam',
    coordinates: { latitude: 15.8772, longitude: 108.3261 },
    description:
      'Thương cảng quốc tế sầm uất bậc nhất Đông Nam Á thế kỷ XVI-XVII, lưu giữ gần như nguyên vẹn kiến trúc đô thị cổ.',
    architectureNote:
      'Sự giao thoa độc đáo giữa kiến trúc nhà ống tường vàng Việt Nam, hội quán người Hoa và cầu gỗ có mái che kiểu Nhật Bản (Chùa Cầu).',
    interestingFacts: [
      'Vào đêm 14 Âm lịch hàng tháng, cả phố cổ tắt đèn điện để thắp sáng bằng hàng nghìn chiếc đèn lồng.',
      'Chùa Cầu (Lai Viễn Kiều) có tuổi đời hơn 400 năm và được in hình trên tờ tiền 20.000 VNĐ.',
      'Ẩm thực đặc trưng nổi tiếng thế giới như Cao Lầu, Mì Quảng, Bánh mì Phượng.',
    ],
    coverImage: 'local:hoi_an',
    gallery: [
      'local:hoi_an',
      'local:hoi_an_2',
      'local:hoi_an_3',
      'local:hoi_an_4',
      'local:hoi_an_5',
      'local:hoi_an_6',
      'local:hoi_an_7',
      'local:hoi_an_8',
      'local:hoi_an_9',
    ],
    openingHours: '07:00 - 21:30',
    ticketPrice: '₫ 80,000',
    region: 'Hội An',
    category: 'Phố cổ & Kiến trúc',
    rating: 4.9,
    reviewCount: 6800,
    estimatedDuration: '3 giờ',
    highlights: ['Tham quan 5 điểm', 'Đêm đèn lồng'],
    reviews: [],
  },
];

const sampleFestivals = [
  {
    slug: 'fest-go-dong-da',
    name: 'Lễ hội Gò Đống Đa',
    date: 'Mùng 5 Tết Âm lịch',
    location: 'Công viên Văn hóa Đống Đa, Hà Nội',
    description:
      'Lễ hội truyền thống kỷ niệm chiến thắng Ngọc Hồi - Đống Đa của Hoàng đế Quang Trung với rước kiệu, múa rồng và diễn sử thi.',
    image: 'local:van_mieu',
    meaning:
      'Tôn vinh tinh thần quật khởi, lòng yêu nước và chiến công hiển hách mùa xuân Kỷ Dậu 1789 của nghĩa quân Tây Sơn.',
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
    slug: 'fest-chua-huong',
    name: 'Lễ hội Chùa Hương',
    date: 'Mùng 6/1 - Hết tháng 3 ÂL',
    location: 'Khu di tích Hương Sơn, Mỹ Đức, Hà Nội',
    description:
      'Lễ hội hành hương lớn bậc nhất miền Bắc kết hợp du ngoạn suối Yến thơ mộng và chiêm bái động Hương Tích.',
    image: 'local:chua_tran_quoc',
    meaning:
      'Cầu bình an, sức khỏe đầu năm mới và chiêm ngưỡng cảnh quan thiên nhiên kỳ vĩ vùng sơn thủy Hương Sơn.',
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
    slug: 'fest-co-loa',
    name: 'Lễ hội Cổ Loa',
    date: 'Mùng 6 - 16 tháng Giêng ÂL',
    location: 'Khu di tích Thành Cổ Loa, Đông Anh, Hà Nội',
    description:
      'Lễ hội tưởng nhớ Đức vua An Dương Vương dựng nước Âu Lạc với nghi thức rước bát bửu và hội thi bắn nỏ truyền thống.',
    image: 'local:hoang_thanh',
    meaning:
      'Gìn giữ ký ức lịch sử thời kỳ dựng nước Âu Lạc và tinh thần thượng võ của người Việt cổ.',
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
    slug: 'fest-giong',
    name: 'Lễ hội Gióng Đền Sóc & Phù Đổng',
    date: 'Mùng 6/1 & Mùng 9/4 ÂL',
    location: 'Sóc Sơn & Gia Lâm, Hà Nội',
    description:
      'Di sản văn hóa phi vật thể đại diện của nhân loại được UNESCO vinh danh, tái hiện truyền thuyết Thánh Gióng đánh giặc Ân.',
    image: 'local:lang_bac_2',
    meaning:
      'Biểu tượng bất diệt của lòng yêu nước, sức mạnh đoàn kết chống giặc ngoại xâm của dân tộc Việt Nam.',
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
    slug: 'fest-ho-guom',
    name: 'Không gian Văn hóa Phố đi bộ Hồ Gươm',
    date: 'Thứ 6 - Chủ nhật hàng tuần',
    location: 'Quanh Hồ Hoàn Kiếm, Hà Nội',
    description:
      'Chuỗi hoạt động văn hóa, âm nhạc dân tộc (Ca trù, Xẩm, Chèo), trò chơi dân gian và triển lãm di sản giữa lòng Thủ đô.',
    image: 'local:ho_guom_1',
    meaning:
      'Tạo không gian giao lưu văn hóa cộng đồng, kết nối di sản truyền thống với nhịp sống hiện đại của người dân Hà Nội.',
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

async function seedDatabase() {
  console.log('🌱 Bắt đầu đồng bộ dữ liệu đầy đủ lên Cloud Firestore...');

  // 1. Upsert Artifacts (9 bảo vật/hiện vật)
  const artifactCol = db.collection('artifacts');
  for (const art of sampleArtifacts) {
    const existing = await artifactCol.where('code', '==', art.code).limit(1).get();
    if (existing.empty) {
      const docRef = await artifactCol.add({
        ...art,
        createdAt: now,
        updatedAt: now,
      });
      console.log(` ✅ Thêm Hiện vật: ${art.name} (${docRef.id})`);
    } else {
      const docRef = existing.docs[0].ref;
      await docRef.update({
        ...art,
        updatedAt: now,
      });
      console.log(` 🔄 Cập nhật Hiện vật: ${art.name} (${docRef.id})`);
    }
  }

  // 2. Upsert Heritage Sites (11 di tích) - khớp theo tên để không tạo trùng
  const siteCol = db.collection('heritage_sites');
  const existingSitesSnap = await siteCol.get();
  const existingSites = existingSitesSnap.docs.map(d => ({
    ref: d.ref,
    id: d.id,
    data: d.data(),
  }));

  for (const site of sampleSites) {
    const { matchKeyword, ...sitePayload } = site;
    const matched = existingSites.find(item =>
      String(item.data.name || '')
        .toLowerCase()
        .includes(matchKeyword)
    );

    if (!matched) {
      const docRef = await siteCol.add({
        ...sitePayload,
        createdAt: now,
        updatedAt: now,
      });
      console.log(` ✅ Thêm Di tích: ${sitePayload.name} (${docRef.id})`);
    } else {
      // Giữ lại các review user đã gửi thêm trước đó (nếu có)
      const oldReviews: any[] = Array.isArray(matched.data.reviews) ? matched.data.reviews : [];
      const seedReviewIds = new Set((sitePayload.reviews || []).map(r => r.id));
      const userAddedReviews = oldReviews.filter(r => !seedReviewIds.has(r.id));
      const mergedReviews = [...userAddedReviews, ...(sitePayload.reviews || [])];

      await matched.ref.update({
        ...sitePayload,
        reviews: mergedReviews,
        reviewCount: Math.max(
          Number(matched.data.reviewCount || 0),
          Number(sitePayload.reviewCount || 0)
        ),
        updatedAt: now,
      });
      console.log(` 🔄 Cập nhật Di tích: ${sitePayload.name} (${matched.id})`);
    }
  }

  // 3. Upsert Festivals (5 lễ hội & sự kiện văn hóa)
  const festivalCol = db.collection('festivals');
  for (const fest of sampleFestivals) {
    const existing = await festivalCol.where('slug', '==', fest.slug).limit(1).get();
    if (existing.empty) {
      const docRef = await festivalCol.add({
        ...fest,
        createdAt: now,
        updatedAt: now,
      });
      console.log(` ✅ Thêm Lễ hội: ${fest.name} (${docRef.id})`);
    } else {
      const docRef = existing.docs[0].ref;
      await docRef.update({
        ...fest,
        updatedAt: now,
      });
      console.log(` 🔄 Cập nhật Lễ hội: ${fest.name} (${docRef.id})`);
    }
  }

  console.log('🎉 Hoàn tất đồng bộ 9 hiện vật, 11 di tích và 5 lễ hội lên Cloud Firestore!');
  process.exit(0);
}

seedDatabase().catch(err => {
  console.error('❌ Lỗi khi đồng bộ dữ liệu:', err);
  process.exit(1);
});
