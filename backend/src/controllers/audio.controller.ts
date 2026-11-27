import { Request, Response, NextFunction } from 'express';
import { TtsService } from '../services/tts.service';
import { ApiResponse } from '../utils/apiResponse';

const TOUR_SCRIPTS: Record<string, string> = {
  'tour-1':
    'Chào mừng bạn đến với hành trình khám phá Văn minh Sông Hồng và Văn hóa Đông Sơn. Nổi bật nhất là Trống đồng Ngọc Lũ, bảo vật quốc gia tiêu biểu cho kỹ nghệ đúc đồng đỉnh cao của người Việt cổ cách đây hơn hai nghìn năm, với hình ảnh ngôi sao mười bốn cánh và chim Lạc bay trên mặt trống.',
  'tour-2':
    'Chào mừng bạn đến với chuyên đề Nghệ thuật Gốm Chu Đậu. Ra đời từ thế kỷ mười lăm tại vùng đất Hải Dương xưa, gốm Chu Đậu nổi danh với lớp men tro trấu tự nhiên cùng nét vẽ hoa lam phóng khoáng, từng theo con đường tơ lụa trên biển vươn ra khắp thế giới.',
  'tour-3':
    'Chào mừng bạn đến với hành trình Bảo vật Quốc gia tại Hoàng thành Thăng Long. Nơi đây lưu giữ tầng văn hóa khảo cổ học liên tục suốt hơn một nghìn ba trăm năm, phản ánh lịch sử hào hùng của các triều đại Lý, Trần, Lê qua nhiều hiện vật cung đình quý giá.',
};

const SITE_SCRIPTS: Record<string, string> = {
  'văn miếu':
    'Chào mừng bạn đến với Văn Miếu Quốc Tử Giám, ngôi trường đại học đầu tiên của Việt Nam nằm tại thủ đô Hà Nội. Được xây dựng vào năm 1070 dưới triều đại vua Lý Thánh Tông, Văn Miếu ban đầu là nơi thờ Khổng Tử và các bậc hiền triết Nho giáo. Đến năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám ngay bên cạnh để làm nơi học tập cho hoàng tử và con em quan lại, sau này mở rộng đón nhân tài từ khắp cả nước. Quần thể kiến trúc nơi đây được quy hoạch hài hòa qua năm lớp không gian nối tiếp nhau dọc theo trục thần đạo hướng Nam Bắc. Bước qua cổng Văn Miếu Môn, du khách sẽ đi qua Đại Trung Môn để tiến vào Khuê Văn Các, công trình gác gỗ tám mái biểu tượng của trí tuệ và là biểu trưng chính thức của thủ đô Hà Nội. Phía sau Khuê Văn Các là giếng Thiên Quang hình vuông tượng trưng cho đất, soi bóng tám mươi hai tấm bia Tiến sĩ đặt trên lưng rùa đá. Mỗi tấm bia khắc tên những bậc đỗ đạt qua các khoa thi từ năm 1442 đến năm 1779 và đã được UNESCO vinh danh là Di sản Tư liệu Thế giới. Khu vực trong cùng là Điện Đại Thành và khu Thái Học, nơi tưởng niệm Chu Văn An, người thầy mẫu mực của muôn đời. Ngày nay, Văn Miếu Quốc Tử Giám không chỉ là di tích lịch sử kiến trúc đặc sắc mà còn là điểm đến linh thiêng nơi học sinh, sinh viên thường ghé thăm trước mỗi kỳ thi và xin chữ đầu xuân.',
  'hỏa lò':
    'Chào mừng bạn đến với Di tích lịch sử Nhà tù Hỏa Lò, tọa lạc tại số 1 phố Hỏa Lò, quận Hoàn Kiếm, Hà Nội. Công trình này được thực dân Pháp xây dựng vào năm 1896 trên nền đất của làng nghề làm đồ gốm Phụ Khánh xưa, với tên gọi tiếng Pháp là Maison Centrale. Với bức tường đá cao bốn mét được gia cố thép và hệ thống xà lim kiên cố, nơi đây từng được coi là một trong những nhà tù kiên cố nhất Đông Dương. Trong suốt gần sáu mươi năm tồn tại dưới chế độ thực dân, Hỏa Lò là nơi giam giữ hàng vạn chiến sĩ yêu nước và nhà cách mạng Việt Nam như Phan Bội Châu, Nguyễn Văn Cừ, Trường Chinh, Lê Duẩn. Dù chịu đựng chế độ giam cầm khắc nghiệt, các chiến sĩ vẫn biến nhà tù thành trường học cách mạng, tổ chức học chữ, truyền bá lý tưởng và tìm cách vượt ngục trở về hoạt động. Ở giữa sân tù còn lưu giữ cây bàng cổ thụ lịch sử, nơi tù nhân chính trị từng hái lá và vỏ cây làm thuốc chữa bệnh cho đồng đội. Trong thời kỳ kháng chiến chống Mỹ, nơi đây tiếp tục giam giữ một số phi công Mỹ và được họ gọi với biệt danh Hilton Hà Nội. Ngày nay, phần lớn diện tích nhà tù đã nhường chỗ cho tòa tháp hiện đại, phần di tích còn lại được bảo tồn thành bảo tàng sống động với chương trình trải nghiệm Đêm Thiêng Liêng đầy xúc động.',
  'hoàng thành':
    'Chào mừng bạn đến với Khu di tích Trung tâm Hoàng thành Thăng Long, Di sản Văn hóa Thế giới được UNESCO công nhận vào năm 2010 nhân dịp đại lễ nghìn năm Thăng Long Hà Nội. Năm 1010, vua Lý Thái Tổ ban Chiếu dời đô từ Hoa Lư ra thành Đại La và đổi tên thành Thăng Long, mở đầu cho hơn tám thế kỷ kinh đô rực rỡ của các triều đại Lý, Trần, Lê, Mạc. Điểm độc đáo bậc nhất của Hoàng thành Thăng Long là hệ thống tầng văn hóa khảo cổ học tại khu vực 18 Hoàng Diệu, nơi các nhà khoa học tìm thấy dấu tích kiến trúc, giếng cổ, đồ gốm và tiền xu chồng xếp liên tục suốt hơn một nghìn ba trăm năm. Tham quan từ cổng Đoan Môn uy nghi, du khách sẽ tiến vào nền Điện Kính Thiên với đôi rồng đá chạm khắc tinh xảo từ thời Lê Sơ, tiếp đó là Hậu Lâu, Bắc Môn và Cột cờ Hà Nội cao hơn ba mươi ba mét. Trong khu di tích còn bảo tồn Hầm chỉ huy Tác chiến D67, căn hầm bê tông kiên cố từng là nơi làm việc của Bộ Chính trị và Quân ủy Trung ương trong những năm tháng lịch sử chống Mỹ cứu nước.',
  'lăng chủ tịch':
    'Chào mừng bạn đến với Quảng trường Ba Đình và Lăng Chủ tịch Hồ Chí Minh, không gian lịch sử thiêng liêng bậc nhất của dân tộc Việt Nam. Chính tại quảng trường rộng lớn này, vào ngày mùng 2 tháng 9 năm 1945, Chủ tịch Hồ Chí Minh đã đọc bản Tuyên ngôn Độc lập khai sinh ra nước Việt Nam Dân chủ Cộng hòa. Lăng Bác được khởi công xây dựng năm 1973 và khánh thành năm 1975, mang dáng dấp kết hợp giữa kiến trúc hiện đại trang nghiêm và hình ảnh ngôi nhà sàn truyền thống của người Việt. Công trình cao hai mươi mốt mét sáu với ba lớp kiến trúc ốp đá granite xám, bên trong sử dụng nhiều loại gỗ quý do đồng bào cả nước gửi tặng. Hàng ngày vào lúc sáu giờ sáng và hai mươi mốt giờ tối, nghi lễ Thượng cờ và Hạ cờ diễn ra trang trọng trước quảng trường. Sau khi vào lăng viếng Bác, du khách có thể tiếp tục tham quan Phủ Chủ tịch, Ao cá Bác Hồ và ngôi nhà sàn gỗ giản dị nơi Người từng sống và làm việc suốt những năm cuối đời.',
  'hồ hoàn kiếm':
    'Chào mừng bạn đến với Hồ Hoàn Kiếm và Đền Ngọc Sơn, trái tim văn hóa và biểu tượng thân thương của thủ đô Hà Nội. Hồ mang tên Hoàn Kiếm gắn liền với truyền thuyết thế kỷ mười lăm về vua Lê Thái Tổ sau khi đánh thắng giặc Minh đã trả lại thanh gươm thần cho Rùa Vàng ngay trên mặt hồ xanh biếc. Giữa lòng hồ là Tháp Rùa cổ kính được xây dựng vào cuối thế kỷ mười chín trên gò đất nhỏ, soi bóng xuống hàng liễu rủ và những tán lộc vừng cổ thụ. Phía bắc hồ là quần thể Đền Ngọc Sơn tọa lạc trên đảo Ngọc, nối liền với bờ bằng cây cầu Thê Húc sơn màu đỏ son rực rỡ, mang ý nghĩa nơi đậu ánh sáng mặt trời buổi sớm mai. Trước cổng đền là Tháp Bút vươn cao với ba chữ Tả Thanh Thiên nghĩa là viết lên trời xanh, cùng Đài Nghiên khắc bài minh triết lý sâu sắc của danh sĩ Nguyễn Văn Siêu. Vào mỗi dịp cuối tuần, khu vực quanh hồ trở thành phố đi bộ nhộn nhịp với các hoạt động âm nhạc dân tộc, trò chơi dân gian và triển lãm văn hóa cộng đồng.',
  'bát tràng':
    'Chào mừng bạn đến với Làng gốm cổ truyền Bát Tràng bên bờ sông Hồng thuộc huyện Gia Lâm, Hà Nội. Hình thành từ hơn năm trăm năm trước, Bát Tràng là một trong những làng nghề gốm sứ lâu đời và nổi tiếng nhất Việt Nam. Tên gọi Bát Tràng mang ý nghĩa nơi sản xuất bát đĩa lớn, nơi hội tụ những nghệ nhân tài hoa từ vùng đất Ninh Bình xưa di cư ra kinh thành Thăng Long. Gốm Bát Tràng nổi tiếng nhờ nguồn đất sét trắng dẻo mịn, kỹ thuật chuốt tay khéo léo và các dòng men truyền thống độc đáo như men ngọc, men rạn cổ, men nâu và gốm hoa lam. Ghé thăm Bát Tràng hôm nay, du khách không chỉ được dạo bước trong những con ngõ nhỏ tường gạch rêu phong, khám phá chợ gốm sầm uất mà còn có thể tự tay ngồi bàn xoay nặn gốm, vẽ hoa văn và ghé thăm Bảo tàng Gốm Bát Tràng với kiến trúc bảy bàn xoay khổng lồ đầy ấn tượng.',
};

export class AudioController {
  static async synthesize(req: Request, res: Response, next: NextFunction) {
    try {
      const { text, voice } = req.body;
      if (!text) {
        return ApiResponse.error(res, 'Vui lòng cung cấp nội dung văn bản (text)', 400);
      }

      const audioBuffer = await TtsService.synthesizeSpeech(text, voice);
      if (!audioBuffer) {
        return ApiResponse.success(
          res,
          { fallbackToClientTTS: true },
          'Không thể tạo audio thuyết minh lúc này'
        );
      }

      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length,
      });
      return res.send(audioBuffer);
    } catch (error) {
      next(error);
    }
  }

  static async speak(req: Request, res: Response, next: NextFunction) {
    try {
      const text = String(req.query.text || '').trim();
      if (!text) {
        return ApiResponse.error(res, 'Thiếu tham số text', 400);
      }

      const audioBuffer = await TtsService.synthesizeSpeech(text);
      if (!audioBuffer) {
        return ApiResponse.error(res, 'Không tạo được giọng đọc', 502);
      }

      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length,
        'Cache-Control': 'public, max-age=86400',
      });
      return res.send(audioBuffer);
    } catch (error) {
      next(error);
    }
  }

  static async getTourAudio(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id || '');
      const script = TOUR_SCRIPTS[id];
      if (!script) {
        return ApiResponse.error(res, 'Không tìm thấy bài thuyết minh', 404);
      }

      const audioBuffer = await TtsService.synthesizeSpeech(script);
      if (!audioBuffer) {
        return ApiResponse.error(res, 'Không tạo được giọng đọc', 502);
      }

      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length,
        'Cache-Control': 'public, max-age=86400',
      });
      return res.send(audioBuffer);
    } catch (error) {
      next(error);
    }
  }

  static async getSiteAudio(req: Request, res: Response, next: NextFunction) {
    try {
      const name = String(req.query.name || '').toLowerCase();
      const fallbackText = String(req.query.text || '').trim();

      let script = '';
      for (const [key, value] of Object.entries(SITE_SCRIPTS)) {
        if (name.includes(key)) {
          script = value;
          break;
        }
      }

      if (!script) {
        script =
          fallbackText ||
          'Chào mừng bạn đến tham quan di tích văn hóa lịch sử Việt Nam. Chúc bạn có một hành trình khám phá thật nhiều trải nghiệm ý nghĩa.';
      }

      const audioBuffer = await TtsService.synthesizeSpeech(script);
      if (!audioBuffer) {
        return ApiResponse.error(res, 'Không tạo được giọng đọc', 502);
      }

      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length,
        'Cache-Control': 'public, max-age=86400',
      });
      return res.send(audioBuffer);
    } catch (error) {
      next(error);
    }
  }
}
