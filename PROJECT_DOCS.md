# Tài Liệu Tổng Quan Dự Án: Nền Tảng Di Sản & Văn Hóa Việt

Tài liệu này tóm tắt ngắn gọn, dễ hiểu về **tính năng**, **công nghệ / thư viện sử dụng**, **luồng hoạt động**, và **cách khởi chạy** của dự án `prj-van-hoa`.

---

## 1. Kiến Trúc Tổng Quan

Dự án được tổ chức theo mô hình Monorepo gồm 3 phần chính:

| Thư mục | Vai trò | Công nghệ chính |
| :--- | :--- | :--- |
| `mobile/` | Ứng dụng di động (Android / iOS) | React Native `0.76.6`, TypeScript |
| `backend/` | Máy chủ API trung gian & xử lý nghiệp vụ | Node.js, Express, TypeScript |
| `shared/` | Kiểu dữ liệu dùng chung (`HeritageSite`, `CulturalArtifact`, `SiteReview`...) | TypeScript (`@prj-van-hoa/shared`) |

---

## 2. Các Tính Năng Chính Đã Xây Dựng

### A. Trang Chủ & Khám Phá Di Tích (`HomeScreen`)
- **Lọc theo khu vực:** Chọn *Hà Nội, Ninh Bình, Huế, Hội An* trong mục *"Bạn muốn đi đâu chơi?"* để lọc đúng các điểm tham quan của vùng đó.
- **Điểm tham quan nổi bật:** Hiển thị 11 di tích (trong đó có 8 điểm tại Hà Nội: *Văn Miếu, Nhà tù Hỏa Lò, Bảo tàng Lịch sử Quốc gia, Chùa Trấn Quốc, Hoàng thành Thăng Long, Lăng Bác, Hồ Gươm & Đền Ngọc Sơn, Làng gốm Bát Tràng*), kèm giá vé, giờ mở cửa, đánh giá và nút yêu thích.
- **Lễ hội & Sự kiện văn hóa Hà Nội:** 5 lễ hội/sự kiện tiêu biểu (*Gò Đống Đa, Chùa Hương, Cổ Loa, Hội Gióng, Phố đi bộ Hồ Gươm*) kèm lịch trình hoạt động, ý nghĩa văn hóa và **video tư liệu YouTube**.
- **Phong tục & Truyền thống + Thư viện Hiện vật:** Thông tin văn hóa phi vật thể và các bảo vật quốc gia (*Trống đồng Ngọc Lũ, Bình gốm Chu Đậu, Tượng Quan Âm Nghìn Mắt Nghìn Tay*).

### B. Chi Tiết Di Tích, Đánh Giá & Hỏi Đáp (`ArtifactDetailScreen`)
- **Thư viện ảnh (9 ảnh/di tích):** Lướt và chọn ảnh thu nhỏ để xem từng góc kiến trúc.
- **Giới thiệu & Điều thú vị:** Mô tả giá trị lịch sử, kiến trúc đặc sắc và các điểm nhấn nổi bật.
- **Thuyết minh tự động (~2–3 phút):** Nghe giọng đọc tiếng Việt trực tiếp cho từng di tích.
- **Đánh giá từ du khách Việt:** Danh sách thẻ đánh giá lướt ngang + nút **"+ Viết đánh giá"** để thêm nhận xét mới.
- **Bạn muốn biết gì? (FAQ & Hỏi chuyên sâu):** Câu hỏi gợi ý mở rộng nhanh + khung **"Đặt câu hỏi chuyên sâu"** kết nối **Gemini 2.5 Flash**.

### C. Lịch Trình Khám Phá & Tự Tạo Lộ Trình (`ItineraryDetailScreen`, `TripBuilderScreen`)
- **Lộ trình theo khung giờ (Timeline):** Tính tự động thời gian từng điểm (`08:30 - 10:00`...), khoảng cách giữa các chặng (km), tổng thời lượng, tổng tiền vé và nút **Đánh dấu đã đến**.
- **Tự tạo lịch trình:** Chọn khu vực, quỹ thời gian (*Nửa ngày / 1 ngày*) và tick chọn các điểm → Hệ thống tự sắp xếp thứ tự đi gần nhau nhất theo tọa độ GPS (`optimizeRouteByDistance`).
- **Widget theo dõi toàn cục (`ItineraryContext`):** Thanh nhỏ ở đáy màn hình hiển thị lịch trình đang theo (*X/Y điểm*) để mở nhanh hoặc bấm `✕` kết thúc.

### D. Bản Đồ Văn Hóa (`CulturalMapScreen`)
- Hiển thị bản đồ đường phố miễn phí bằng **Leaflet + OpenStreetMap HOT** trong `WebView` (không cần Google Maps API Key).
- **Vẽ đường đi thật:** Dùng **OSRM Routing API** vẽ tuyến đường uốn lượn bám sát đường phố thật khi xem lộ trình `1 → 2 → 3`, kèm nút **"Đặt lại bản đồ"**.
- **Vị trí của tôi:** Xin quyền GPS (`ACCESS_FINE_LOCATION`) và vẽ chấm xanh dương định vị người dùng trên bản đồ.

### E. Tra Cứu Qua Ảnh (`ScannerScreen`)
- Dùng Camera của thiết bị chụp hiện vật/địa điểm, gửi về Backend nhận diện bằng **Gemini 2.5 Flash Vision** (hoặc YOLO nếu bật `ai-service`), hiển thị thẻ kết quả tùy biến (tên, độ tin cậy, mô tả ngắn) và xem chi tiết.

### F. Thuyết Minh Tự Động Toàn Cục (`AudioTourScreen`, `AudioMiniPlayer`, `AudioPlayerContext`)
- Giọng đọc tiếng Việt tổng hợp từ Backend (`/api/v1/audio/...`).
- Thanh phát nhạc/thuyết minh ghim ở đáy toàn bộ ứng dụng (chuyển trang vẫn điều khiển được), hỗ trợ **thanh tua**, **`-5s` / `+5s`**, **tốc độ `1x` → `1.25x` → `1.5x` → `2x`**, tạm dừng và tắt hẳn.

---

## 3. Thư Viện & Dịch Vụ Sử Dụng

### Mobile (`mobile/package.json`)
- **Điều hướng:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
- **Gọi API:** `axios` (`src/api/client.ts`)
- **Camera:** `react-native-vision-camera`
- **Âm thanh (Thuyết minh):** `react-native-sound`
- **Bản đồ WebView (Leaflet):** `react-native-webview`

### Backend (`backend/package.json`) & Cloud
- **Server & Middleware:** `express`, `cors`, `dotenv`, `multer` (nhận file ảnh upload), `axios`
- **Cơ sở dữ liệu:** `firebase-admin` kết nối **Cloud Firestore** (lưu `sites`, `artifacts`)
- **AI & Giọng đọc:**
  - **Google Gemini 2.5 Flash API:** Trả lời câu hỏi chuyên sâu (`/api/v1/ai/ask`) & nhận diện ảnh (`/api/v1/ai/detect`).
  - **Google Translate TTS (`tl=vi`):** Tổng hợp giọng đọc tiếng Việt MP3 kèm cache trên RAM (`/api/v1/audio/site`, `/api/v1/audio/tour/:id`, `/api/v1/audio/speak`).
- **Bản đồ & Định tuyến:** `OpenStreetMap HOT` (tile bản đồ) + `OSRM` (tìm đường đi thực tế).

---

## 4. Luồng Hoạt Động Chính

```mermaid
flowchart LR
    U["Người dùng (Mobile App)"] -->|"1. Mở Trang chủ / Bản đồ"| API["Backend Express (:5000)"]
    API -->|"Đọc dữ liệu"| DB[("Cloud Firestore")]
    U -->|"2. Bấm Nghe thuyết minh"| TTS["GET /api/v1/audio/site|tour"]
    TTS -->|"Tạo & cache MP3"| GTTS["Google TTS (vi)"]
    U -->|"3. Chụp ảnh / Hỏi chuyên sâu"| AI["POST /api/v1/ai/detect|ask"]
    AI -->|"Phân tích ảnh & trả lời"| GEM["Gemini 2.5 Flash"]
    U -->|"4. Xem lộ trình trên Bản đồ"| MAP["Leaflet WebView + OSRM"]
```

### Luồng chi tiết theo từng tác vụ:
1. **Khởi động App:** `HomeScreen` gọi `GET /api/v1/sites` và `GET /api/v1/artifacts` → gộp dữ liệu Firestore với bộ ảnh cục bộ (`heritageImages.ts`) → hiển thị lên giao diện.
2. **Lập lịch trình & Xem đường đi:** Người dùng chọn các điểm trong `TripBuilderScreen` → `optimizeRouteByDistance()` sắp xếp theo khoảng cách GPS ngắn nhất → mở `ItineraryDetailScreen` (Timeline) → bấm xem trên Bản đồ → `CulturalMapScreen` gọi OSRM API vẽ đường đi thật nối các điểm `1 → 2 → 3`.
3. **Nghe thuyết minh:** Bấm nút nghe ở `ArtifactDetailScreen` hoặc `AudioTourScreen` → `AudioPlayerContext` gọi `AudioService` (`react-native-sound`) tải luồng MP3 từ Backend → hiển thị thanh `AudioMiniPlayer` toàn cục để tua và chỉnh tốc độ ở mọi màn hình.
4. **Tra cứu ảnh & Hỏi đáp:** `ScannerScreen` chụp ảnh (`takePhoto`) → gửi `FormData` lên `POST /api/v1/ai/detect` → Backend gọi Gemini Vision phân tích và trả về JSON tên + mô tả ngắn.

---

## 5. Hướng Dẫn Chạy Nhanh Trên Máy

1. **Chạy Backend:**
   ```powershell
   npm run backend:dev
   ```
   *(Chạy tại `http://localhost:5000`, cần có `backend/.env` và `backend/serviceAccountKey.json`).*

2. **Chạy Metro Bundler cho Mobile:**
   ```powershell
   npm run mobile:start
   ```

3. **Mở cổng kết nối cho Tablet Android (cắm dây USB truyền dữ liệu):**
   ```powershell
   adb reverse tcp:8081 tcp:8081
   adb reverse tcp:5000 tcp:5000
   ```

4. **Build & Cài app:** Mở thư mục `mobile/android` trong **Android Studio** (Gradle `8.10.2`, JDK `21`) và bấm **Run 'app'**.

