# 🏛️ NỀN TẢNG TÌM HIỂU VĂN HÓA DU LỊCH VIỆT NAM (CULTURE HERITAGE PLATFORM)

Hệ thống ứng dụng di động đa nền tảng và dịch vụ đám mây phục vụ việc số hóa, quảng bá và trải nghiệm di sản văn hóa:
- **Mobile App**: React Native (Cross-platform Android & iOS) với tính năng Bản đồ di tích, Quét camera AI và Thuyết minh tự động (Audio Guide).
- **Backend API**: Node.js + TypeScript + Express.js kết nối Cloud Firestore & Firebase Storage qua Firebase Admin SDK.
- **AI Microservice**: Python FastAPI + YOLO (Computer Vision) nhận diện hiện vật di sản.

---

## 📁 Cấu trúc Thư mục Dự án

```text
prj-van-hoa/
├── backend/                     # RESTful API (Node.js, Express, TypeScript, Firebase Admin)
│   ├── src/
│   │   ├── config/              # Cấu hình Firebase Admin SDK & Biến môi trường
│   │   ├── controllers/         # Controller Hiện vật, Di tích, Audio, AI proxy
│   │   ├── middlewares/         # Auth Firebase, Multer upload, Global error handler
│   │   ├── routes/              # Định tuyến REST API (/api/v1/...)
│   │   ├── services/            # Firestore, Storage, Text-To-Speech, AI Proxy
│   │   ├── utils/               # Logger, chuẩn hóa ApiResponse
│   │   ├── app.ts               # Cấu hình Express app
│   │   └── server.ts            # Entry point chạy server
│   ├── .env.example
│   ├── serviceAccountKey.example.json
│   ├── package.json
│   └── tsconfig.json
│
├── mobile/                      # Ứng dụng di động (React Native + TypeScript)
│   ├── src/
│   │   ├── api/                 # Axios client gọi Backend (/artifacts, /sites, /ai)
│   │   ├── components/          # Marker bản đồ, Khung ngắm Camera, Mini Audio Player
│   │   ├── hooks/               # useAudioPlayer, useCameraPermission, useLocation
│   │   ├── navigation/          # React Navigation (BottomTabs & Stack)
│   │   ├── screens/
│   │   │   ├── Home/            # Trang chủ khám phá di sản
│   │   │   ├── Map/             # Bản đồ văn hóa (React Native Maps)
│   │   │   ├── Scanner/         # Quét nhận diện hiện vật (Vision Camera + AI)
│   │   │   ├── ArtifactDetail/  # Chi tiết hiện vật & nghe thuyết minh
│   │   │   └── AudioTour/       # Danh sách thuyết minh tự động
│   │   ├── services/            # Audio Service (react-native-sound)
│   │   ├── utils/               # Tính khoảng cách GPS (Haversine)
│   │   └── App.tsx              # Root Component
│   ├── package.json
│   └── tsconfig.json
│
├── ai-service/                  # Dịch vụ trí tuệ nhân tạo (Computer Vision - YOLO)
│   ├── app/
│   │   ├── models/              # Trọng số YOLO (best.pt) và labels.json
│   │   ├── routes/              # POST /api/v1/predict (Nhận diện ảnh)
│   │   ├── services/            # Detector nạp model hoặc bật Mock test
│   │   └── main.py              # Khởi tạo server FastAPI
│   ├── Dockerfile
│   ├── requirements.txt
│   └── README.md
│
├── shared/                      # Types / DTOs dùng chung giữa Mobile & Backend
│   ├── src/
│   │   ├── artifact.ts          # Định nghĩa Hiện vật văn hóa
│   │   ├── site.ts              # Định nghĩa Địa điểm di tích & Tọa độ
│   │   ├── ai.ts                # Định nghĩa BoundingBox & Kết quả YOLO
│   │   └── api.ts               # Định nghĩa ApiResponse chuẩn
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

---

## ⚡ Hướng dẫn Cài đặt & Khởi chạy

### 1. Cấu hình Backend (`backend/`)
1. Di chuyển vào thư mục backend:
   ```bash
   cd backend
   npm install
   ```
2. Tạo file `.env` từ `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Đặt file chứng thực `serviceAccountKey.json` tải từ **Firebase Console > Project Settings > Service Accounts** vào thư mục `backend/`.
4. Chạy server ở chế độ phát triển:
   ```bash
   npm run dev
   ```
   Server sẽ lắng nghe tại: `http://localhost:5000/api/v1/health`

---

### 2. Cấu hình AI Service (`ai-service/`)
1. Tạo môi trường ảo Python:
   ```bash
   cd ai-service
   python -m venv venv
   # Trên Windows:
   .\venv\Scripts\activate
   # Trên Mac/Linux:
   source venv/bin/activate
   ```
2. Cài đặt thư viện:
   ```bash
   pip install -r requirements.txt
   ```
3. Khởi chạy FastAPI:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```
   Tài liệu Swagger UI: `http://localhost:8000/docs`

---

### 3. Cấu hình Mobile App (`mobile/`)
1. Cài đặt các gói phụ thuộc:
   ```bash
   cd mobile
   npm install
   ```
2. Chạy ứng dụng:
   ```bash
   # Chạy Metro Bundler
   npm run start

   # Khởi chạy trên Android
   npm run android

   # Khởi chạy trên iOS (chỉ trên macOS)
   npm run ios
   ```

---

## 📡 Danh sách RESTful API chính (`/api/v1`)

| Phương thức | Endpoint | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/health` | Kiểm tra trạng thái máy chủ |
| `GET` | `/artifacts` | Lấy danh sách hiện vật di sản (hỗ trợ lọc theo `category`) |
| `GET` | `/artifacts/:id` | Xem chi tiết hiện vật và liên kết audio thuyết minh |
| `POST` | `/artifacts` | Tạo mới hiện vật (kèm quyền Admin) |
| `GET` | `/sites` | Lấy danh sách các điểm di tích văn hóa / bảo tàng kèm tọa độ GPS |
| `POST` | `/ai/detect` | Upload ảnh từ camera để nhận diện qua YOLO và lấy thông tin hiện vật |
| `POST` | `/audio/synthesize` | Tạo giọng đọc thuyết minh tự động từ văn bản (TTS) |

---

## 🎨 Điểm nổi bật trong Thiết kế
- **Bản sắc Văn hóa**: Tông màu chủ đạo là Đỏ son trầm (`#8B1E1E`), Vàng đồng hoàng kim (`#C8963E`) và Nền giấy dó (`#FAF7F2`), mang lại cảm giác cổ kính, trang trọng và đậm chất di sản.
- **Microservice Linh hoạt**: Tách riêng module AI (YOLO) giúp dễ dàng huấn luyện lại mô hình hoặc scale độc lập mà không ảnh hưởng đến API chính.
- **Chế độ Mock thông minh**: Có sẵn Mock Fallback cho cả YOLO và Firebase, cho phép bạn phát triển và test trơn tru giao diện ngay cả khi chưa kết nối thiết bị thật hay GPU.
