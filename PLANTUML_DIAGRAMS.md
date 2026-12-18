# BỘ MÃ PLANTUML CHO BÁO CÁO BÀI TẬP LỚN
## Đề tài: Nền tảng Tìm hiểu Văn hóa và Du lịch Việt Nam (Culture Heritage Platform)

> **Hướng dẫn sử dụng:** Copy từng đoạn code từ `@startuml` đến `@enduml`, dán vào trang [https://www.plantuml.com/plantuml](https://www.plantuml.com/plantuml) hoặc [https://www.planttext.com](https://www.planttext.com) để xuất ra file ảnh PNG/SVG và chèn vào đúng các khung `[CHÈN HÌNH ...]` tương ứng trong file báo cáo Word `Bao_Cao_BTL_Di_San_Van_Hoa_Viet.docx`.

---

## 1. Biểu đồ Use Case tổng quát – 8 Use Case trọng tâm (Chèn vào Hình 1.1 – Phần 1.b)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle
skinparam monochrome true
skinparam shadowing false
skinparam actorStyle awesome

actor "Du khách\n(Người dùng)" as User
actor "Google Gemini AI\n(LLM & Vision)" as Gemini <<External System>>
actor "AI Microservice\n(YOLO)" as YOLO <<External System>>
actor "Google TTS\n(Giọng đọc)" as TTS <<External System>>
actor "OSM & OSRM\n(Bản đồ & Định tuyến)" as OSRM <<External System>>

rectangle "Hệ thống Nền tảng Văn hóa & Du lịch Việt Nam" {

  package "Nhận diện & Tri thức AI" {
    usecase "UC01: Nhận diện hiện vật &\ndi tích qua ảnh (YOLO + Gemini)" as UC01
    usecase "UC06: Tìm kiếm địa danh AI\n& đồng bộ tọa độ Bản đồ" as UC06
    usecase "UC08: Hỏi đáp chuyên sâu\nvăn hóa theo ngữ cảnh di tích" as UC08
  }

  package "Lịch trình & Gợi ý Thông minh" {
    usecase "UC02: Gợi ý du lịch & ẩm thực\ncá nhân hóa bằng AI" as UC02
    usecase "UC03: Hội thoại tinh chỉnh\nlịch trình AI đa lượt (+ Undo)" as UC03
    usecase "UC04: Tự tạo lịch trình &\ntối ưu lộ trình GPS (Haversine)" as UC04
  }

  package "Bản đồ & Thuyết minh Toàn cục" {
    usecase "UC05: Bản đồ Văn hóa số &\nđịnh tuyến đường phố OSRM + GPS" as UC05
    usecase "UC07: Thuyết minh tự động toàn cục\n(Mini Player + TTS RAM Cache)" as UC07
  }
}

User --> UC01
User --> UC02
User --> UC04
User --> UC05
User --> UC06
User --> UC07
User --> UC08

UC02 ..> UC03 : <<extend>>
UC02 ..> UC05 : <<extend>>
UC04 ..> UC05 : <<extend>>
UC06 ..> UC05 : <<extend>>

UC01 --> YOLO
UC01 --> Gemini
UC02 --> Gemini
UC03 --> Gemini
UC06 --> Gemini
UC08 --> Gemini
UC07 --> TTS
UC05 --> OSRM

@enduml
```

---

## 2. Biểu đồ Kiến trúc Hệ thống Tổng thể (Chèn vào Hình 1.2 – Phần 1.c)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false
skinparam componentStyle rectangle

package "Client Tier - Mobile App (React Native 0.76.6 + TypeScript)" {
  [Navigation & UI Screens\n(Home, Detail, Map, Scanner,\nItinerary, SmartRecommend, Search)] as UI
  [Global State Contexts\n(AudioPlayerContext,\nItineraryContext)] as CTX
  [Device Modules\n(Vision Camera, GPS,\nreact-native-sound, WebView Leaflet)] as DEV
  [API Client (Axios)\n& Shared Types (@prj-van-hoa/shared)] as API
  UI --> CTX
  UI --> DEV
  UI --> API
}

package "Application Tier - Backend API (Node.js + Express + TypeScript :5000)" {
  [REST Routes (/api/v1)\nsites, artifacts, audio, ai] as ROUTES
  [Middlewares\n(CORS, Multer Upload,\nFirebase Auth, Error Handler)] as MW
  [Controllers & Services\n(FirestoreService, TtsService + RAM Cache,\nAiProxyService, RecommendationService)] as SVC
  ROUTES --> MW
  MW --> SVC
}

package "AI Tier - Microservice (Python FastAPI :8000)" {
  [POST /api/v1/predict\n(ArtifactDetector - Ultralytics YOLO\n+ Mock Fallback)] as YOLO_SVC
}

package "Data & Cloud Services" {
  database "Cloud Firestore\n(heritage_sites, artifacts,\nfestivals)" as FS
  database "Firebase Storage\n(Ảnh & Audio)" as STORAGE
  [Google Gemini 2.5 Flash\n(Vision, Q&A, Recommend, Search)] as GEMINI
  [Google Translate TTS\n(tl=vi MP3)] as GTTS
  [OpenStreetMap HOT &\nOSRM Routing Engine] as MAP_EXT
}

API --> ROUTES : HTTPS / REST JSON & Multipart
SVC --> FS : Firebase Admin SDK
SVC --> STORAGE : Firebase Admin SDK
SVC --> YOLO_SVC : HTTP POST (timeout 1.5s)
SVC --> GEMINI : HTTPS REST API
SVC --> GTTS : HTTPS GET (chunk <= 180 chars)
DEV --> MAP_EXT : Tile Map & Route Geometry

@enduml
```

---

## 3. Biểu đồ Cơ sở Dữ liệu / Quan hệ Thực thể ERD (Chèn vào Hình 1.3 – Phần 1.d)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

entity "heritage_sites (Collection)" as SITE {
  * id : string <<PK>>
  --
  * name : string
  * address : string
  * coordinates : GeoCoordinates {lat, lng}
  * description : string
  * coverImage : string
  gallery : string[]
  openingHours : string
  ticketPrice : string
  region : string
  category : string
  rating : number
  reviewCount : number
  estimatedDuration : string
  highlights : string[]
  discountNote : string
  architectureNote : string
  interestingFacts : string[]
  featuredArtifactIds : string[] <<FK>>
  reviews : SiteReview[] <<Embedded>>
  createdAt : ISOString
  updatedAt : ISOString
}

entity "SiteReview (Embedded Object)" as REVIEW {
  * id : string
  --
  * author : string
  * date : string
  * rating : number (1..5)
  label : string
  * comment : string
}

entity "artifacts (Collection)" as ARTIFACT {
  * id : string <<PK>>
  --
  * name : string
  * code : string <<Unique / YOLO Label>>
  * category : string
  * epoch : string
  * originLocation : string
  currentLocationId : string <<FK>>
  * description : string
  * images : string[]
  audioGuideUrl : string
  audioDurationSeconds : number
  tags : string[]
  createdAt : ISOString
  updatedAt : ISOString
}

entity "festivals (Collection)" as FESTIVAL {
  * id : string <<PK>>
  --
  * name : string
  * date : string
  * location : string
  * description : string
  * image : string
  schedule : string[]
  meaning : string
  videos : FestivalVideo[] <<Embedded>>
}

entity "FestivalVideo (Embedded Object)" as VIDEO {
  * id : string (YouTube ID)
  --
  * title : string
}

entity "ItineraryPlan (Client State)" as PLAN {
  * id : string
  --
  * title : string
  * region : string
  * durationLabel : string
  startHour : number
  startMinute : number
  estimatedCost : string
  tag : string
  lunchSuggestion : string
  sites : HeritageSite[]
}

SITE "1" *-- "0..*" REVIEW : chứa nhúng (reviews[])
SITE "1" o-- "0..*" ARTIFACT : lưu giữ (currentLocationId /\nfeaturedArtifactIds)
FESTIVAL "1" *-- "0..*" VIDEO : chứa nhúng (videos[])
PLAN "1" o-- "1..*" SITE : sắp xếp lộ trình (sites[])

@enduml
```

---

## 4. Biểu đồ Hoạt động – Chức năng Khám phá Di tích & Thuyết minh toàn cục (Chèn vào Hình 2.1 – Phần 2 - Long)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

start
:Người dùng mở ứng dụng (HomeScreen);
:Gọi API GET /api/v1/sites, /artifacts, /sites/festivals;
if (Kết nối Backend thành công?) then (Có)
  :Gộp dữ liệu Firestore với bộ ảnh cục bộ (heritageImages.ts);
else (Không)
  :Nạp dữ liệu dự phòng mặc định (DEFAULT_SITES);
endif
:Hiển thị Trang chủ (Lọc khu vực, Điểm nổi bật, Lễ hội, Hiện vật);
:Người dùng chọn khu vực hoặc bấm vào 1 Di tích;
:Điều hướng sang ArtifactDetailScreen;
fork
  :Xem thư viện 9 ảnh, mô tả kiến trúc & điều thú vị;
fork again
  :Xem / Viết đánh giá mới -> POST /api/v1/sites/:id/reviews;
fork again
  :Bấm nút "Nghe thuyết minh tự động";
  :AudioPlayerContext gọi GET /api/v1/audio/site?name=...;
  if (Có trong RAM audioCache?) then (Có)
    :Trả ngay Buffer MP3 từ Cache;
  else (Chưa có)
    :Tách văn bản thành các đoạn <= 180 ký tự;
    :Gọi Google TTS (tl=vi) & ghép Buffer MP3;
    :Lưu vào RAM audioCache & trả về Client;
  endif
  :Phát âm thanh qua react-native-sound;
  :Ghim AudioMiniPlayer toàn cục (Tua, -5s/+5s, 1x-2x);
end fork
stop
@enduml
```

---

## 5. Biểu đồ Hoạt động – Chức năng Bản đồ Văn hóa & Định tuyến OSRM (Chèn vào Hình 2.2 – Phần 2 - Long)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

start
:Người dùng mở tab Bản đồ (CulturalMapScreen);
:Khởi tạo WebView nhúng Leaflet + lớp bản đồ OpenStreetMap HOT;
if (Có dữ liệu lộ trình từ Itinerary / Focus từ AI Search?) then (Có)
  :Lấy danh sách điểm routeSites hoặc focusCenter;
  :Vẽ Marker đánh số thứ tự (1, 2, 3...) & tự động fitBounds;
  :Gọi OSRM Routing API (driving/foot) lấy GeoJSON tuyến đường;
  if (OSRM phản hồi thành công?) then (Có)
    :Vẽ Polyline bám sát đường phố thực tế;
  else (Lỗi mạng)
    :Vẽ đường nối nét đứt dự phòng giữa các tọa độ;
  endif
else (Không)
  :Hiển thị toàn bộ Marker các di tích văn hóa mặc định;
endif
if (Người dùng bấm "Vị trí của tôi"?) then (Có)
  :Kiểm tra & xin quyền ACCESS_FINE_LOCATION;
  :Lấy tọa độ GPS hiện tại & gửi postMessage vào WebView;
  :Hiển thị chấm xanh dương vị trí người dùng;
endif
if (Người dùng chạm vào Marker di tích?) then (Có)
  :WebView gửi sự kiện onMessage về React Native;
  :Hiển thị thẻ tóm tắt di tích (Callout) ở đáy màn hình;
  :Cho phép bấm xem chi tiết ArtifactDetailScreen;
endif
stop
@enduml
```

---

## 6. Biểu đồ Hoạt động – Chức năng Nhận diện Hiện vật qua Ảnh AI (Chèn vào Hình 2.3 – Phần 2 - Minh)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

start
:Người dùng mở tab Quét Camera (ScannerScreen);
:Kiểm tra quyền Camera (useCameraPermission);
if (Đã cấp quyền Camera?) then (Chưa)
  :Hiển thị yêu cầu & gọi requestPermission();
  if (Người dùng đồng ý?) then (Không)
    :Hiển thị hướng dẫn mở Cài đặt;
    stop
  endif
endif
:Kích hoạt Vision Camera (camera sau) & khung ngắm CameraOverlay;
:Người dùng căn chỉnh hiện vật và bấm nút Chụp;
:Gọi cameraRef.takePhoto() -> Tạo FormData gửi POST /api/v1/ai/detect;
:Backend Multer nhận file Buffer -> gọi AiProxyService.detectArtifact();
:Thử gọi AI Microservice YOLO (POST :8000/api/v1/predict, timeout 1.5s);
if (YOLO phản hồi có detections?) then (Có)
  :Ánh xạ nhãn YOLO (code) với Firestore (getArtifactByCode);
else (YOLO chưa bật / timeout)
  :Mã hóa ảnh sang Base64;
  :Gọi Google Gemini 2.5 Flash Vision với Prompt chuyên gia văn hóa;
  if (Gemini trả về JSON hợp lệ?) then (Có)
    :Parse tên, nhãn, độ tin cậy, mô tả ngắn & ánh xạ Firestore;
  else (Mất mạng / lỗi API)
    :Trả về kết quả Mock Fallback an toàn;
  endif
endif
:Trả danh sách DetectionResult & inferenceTimeMs về Mobile;
:Hiển thị thẻ kết quả (Ảnh đã chụp, tên, độ tin cậy %, mô tả ngắn);
if (Người dùng bấm "Xem chi tiết"?) then (Có)
  :Điều hướng sang ArtifactDetailScreen kèm thông tin đối tượng;
endif
stop
@enduml
```

---

## 7. Biểu đồ Hoạt động – Chức năng Tìm kiếm Địa danh AI & Đồng bộ Bản đồ (Chèn vào Hình 2.4 – Phần 2 - Minh)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

start
:Người dùng nhập tên địa danh bất kỳ tại TravelSearchScreen / PlaceSearchButton;
:Điều hướng sang PlaceSearchDetailScreen kèm initialQuery;
:Gửi POST /api/v1/ai/place-search tới Backend;
:Backend gọi RecommendationService.searchPlace() -> Google Gemini 2.5 Flash;
if (Gemini phản hồi JSON chuẩn?) then (Có)
  :Trả về AiPlaceSearchResult (tổng quan, lịch sử, giá vé,\ngiờ mở cửa, món ngon phải thử, mẹo du lịch, tọa độ);
else (Lỗi / Timeout)
  :Sử dụng Smart Fallback từ bộ dữ liệu nội bộ;
endif
:Hiển thị hồ sơ chi tiết địa danh cho người dùng;
:Tự động ánh xạ tọa độ (coordinates hoặc getRegionDefaultCoordinates);
:Lưu MapFocusState vào ItineraryContext để đồng bộ với tab Bản đồ;
fork
  :Người dùng bấm "Xem trên Bản đồ" -> Chuyển sang MapTab tại đúng tọa độ;
fork again
  :Người dùng đặt câu hỏi chuyên sâu -> POST /api/v1/ai/ask -> Hiển thị câu trả lời AI;
end fork
stop
@enduml
```

---

## 8. Biểu đồ Hoạt động – Chức năng Gợi ý Lịch trình & Ẩm thực AI + Tinh chỉnh Hội thoại (Chèn vào Hình 2.5 – Phần chung Long & Minh)

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false

start
:Người dùng mở SmartRecommendScreen hoặc TripBuilderScreen;
if (Chọn chế độ nào?) then (Tự tạo thủ công - TripBuilder)
  :Chọn khu vực, quỹ thời gian & tick chọn các điểm di tích;
  :Chạy thuật toán Tham lam láng giềng gần nhất (optimizeRouteByDistance);
  :Tính toán Timeline theo khung giờ (buildTimelineStops) & tổng chi phí vé;
else (Gợi ý thông minh bằng AI - SmartRecommend)
  :Chọn Khu vực, Sở thích, Gu ẩm thực, Ngân sách, Đối tượng, Thời lượng\n(hoặc chọn Quick Preset);
  :Gửi POST /api/v1/ai/recommend tới Backend;
  :RecommendationService gọi Gemini 2.5 Flash (hoặc chấm điểm Smart Fallback);
  :Nhận TravelRecommendationResponse (Điểm tham quan, Quán ăn, Timeline, Mẹo);
  repeat
    :Người dùng xem 3 tab (Tham quan / Ẩm thực / Lịch trình);
    if (Muốn chỉnh sửa lịch trình qua hội thoại?) then (Có)
      :Nhập yêu cầu chỉnh sửa (vd: "đổi quán trưa rẻ hơn", "thêm quán cà phê");
      :Gửi POST /api/v1/ai/recommend/refine kèm lịch sử chat & plan hiện tại;
      :Lưu bản sao plan cũ vào planHistory (hỗ trợ Hoàn tác - Undo);
      :Cập nhật lịch trình mới & hiển thị phản hồi của trợ lý AI;
    endif
  repeat while (Tiếp tục tinh chỉnh?) is (Có)
endif
:Người dùng bấm "Bắt đầu theo dõi lịch trình" hoặc "Xem trên Bản đồ";
:ItineraryContext kích hoạt activePlan & hiển thị Widget theo dõi toàn cục;
:Chuyển danh sách điểm sang CulturalMapScreen để vẽ tuyến đường OSRM;
stop
@enduml
```
