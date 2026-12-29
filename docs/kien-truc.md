# Kiến trúc dự án

Người làm dự án duyệt ngày 28/12/2026. Dấu ★ là phần có ngay trong task "Tạo base code". Phần còn lại thêm dần theo sprint, không tạo sẵn thư mục rỗng.

## Tổng quan

Client và server là hai ứng dụng riêng trong cùng một repo.

```
Trình duyệt → client (Next.js, cổng 3000)
                 │ HTTP, JSON
                 ↓
              server (NestJS, cổng 4000)
              controller → service → repository
                 │                      │
                 ↓                      ↓
             Claude API         PostgreSQL (Prisma)
```

Mã tính lá số và chấm điểm. AI chỉ đọc hiểu lời kể và diễn đạt.

## Thư mục gốc

```
tuvivutuong/
├─ client/               ★ frontend
├─ server/               ★ backend
├─ shared/               ★ kiểu dữ liệu dùng chung
├─ docs/                 ★ tài liệu
├─ .devcontainer/        ★ môi trường viết mã trong Docker, không bắt buộc
├─ .github/workflows/
│  └─ ci.yml             ★ tự kiểm tra khi đẩy mã
├─ docker-compose.yml    ★ PostgreSQL
├─ package.json          ★ một lệnh chạy cả hai bên
├─ .gitignore            ★ chặn .env, node_modules
└─ README.md             ★ cách cài và chạy
```

## Client

```
client/
├─ public/                        hình ảnh (thêm ở Việc 3)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               ★ khung chung
│  │  ├─ page.tsx                 ★ trang chủ
│  │  ├─ lap-la-so/page.tsx       ★
│  │  ├─ luan-giai/page.tsx
│  │  ├─ tim-gio-sinh/page.tsx
│  │  ├─ chat/page.tsx
│  │  ├─ tai-khoan/page.tsx
│  │  └─ quan-tri/page.tsx
│  ├─ features/
│  │  ├─ la-so/
│  │  │  ├─ FormNgaySinh.tsx      ★ form nhập
│  │  │  ├─ LaSo12Cung.tsx        ★ bảng 12 cung
│  │  │  ├─ OCung.tsx             ★ một ô cung
│  │  │  └─ useLapLaSo.ts         ★ gọi API, giữ trạng thái
│  │  └─ kham-pha/, luan-giai/, van-han/, kham-han/,
│  │     tim-gio/, chat/, tai-khoan/, quan-tri/
│  ├─ components/                 ★ nút, ô nhập, thông báo lỗi
│  └─ services/
│     ├─ api.ts                   ★ cấu hình gọi server
│     └─ la-so.service.ts         ★
├─ .env.example                   ★
└─ package.json                   ★
```

## Server

```
server/
├─ src/
│  ├─ main.ts                     ★ khởi động
│  ├─ app.module.ts               ★ gom các module
│  ├─ modules/                    ★ mới có la-so
│  ├─ common/
│  │  ├─ guards/                  kiểm tra đăng nhập, quyền
│  │  └─ filters/                 ★ trả lỗi thống nhất
│  ├─ config/                     ★ đọc biến môi trường
│  └─ database/                   ★ kết nối Prisma
├─ prisma/
│  ├─ schema.prisma               ★ cấu trúc bảng
│  ├─ seed.ts                     nạp luật
│  └─ du-lieu/                    dữ liệu luật, không đưa lên GitHub
├─ test/                          ★
├─ .env.example                   ★ tên biến, không có giá trị
└─ package.json                   ★
```

Bên trong một module:

```
modules/la-so/
├─ la-so.module.ts        ★ khai báo module
├─ la-so.controller.ts    ★ nhận yêu cầu, trả kết quả
├─ la-so.service.ts       ★ xử lý nghiệp vụ
├─ la-so.repository.ts    đọc, ghi database (sprint 2)
├─ dto/lap-la-so.dto.ts   ★ kiểm tra dữ liệu vào
└─ engine/                ★ tính lá số, chỉ module này có
```

## Module

| Module | Việc | Mã chức năng | API chính | Sprint |
|---|---|---|---|---|
| `la-so` | Lập, lưu lá số, tách giờ Tý | A1, A2, A4, A5, E5 | `POST /api/la-so` ★ | 1 |
| `van-han` | Hạn năm, tháng, ngày, đại vận | A3, B2, B6, B7, B11, B13 | `POST /api/van-han` | 1 |
| `tri-thuc` | Luật, nguồn, phiên bản, đo độ đúng | B1, E2, E3, E6, E7 | `/api/quan-tri/luat` | Bộ luật 1, trang quản lý 6 |
| `luan-giai` | Luận giải, căn cứ, lọc nhạy cảm | B3, B4, B5, B9, B10 | `POST /api/luan-giai` | B3, B4 ở sprint 1, B5 ở 2 |
| `tai-khoan` | Đăng nhập, phân quyền, đồng ý, khóa tài khoản | E1, E4, E8, E9, F1, F9 | `/api/tai-khoan` | 2 |
| `kham-han` | Hỏi lại những năm đã qua | B8, B12 | `/api/kham-han` | 2 |
| `tim-gio` | So tối đa 13 lá số, chấm điểm | C1–C4, C6–C8 | `/api/tim-gio` | 3 |
| `chat` | Trò chuyện với AI | D1–D5 | `/api/chat` | 4 |
| `dich-vu` | Lượt hỏi, gói giá, mục trả phí | F2–F8 | `/api/dich-vu` | Trừ lượt 4, quản trị 6 |
| `kham-pha` | Nghĩa sao, cung, tam hợp | A6, A7 | `GET /api/kham-pha` | 7 |

## Quy tắc

1. `client` chỉ gọi server qua `services/`, không chạm database, không giữ khóa AI, không tự tính lá số.
2. Controller không chứa nghiệp vụ, service không viết truy vấn trực tiếp.
3. Module cần nhau thì gọi qua service, không đọc bảng của nhau.
4. Khóa và mật khẩu chỉ nằm trong `.env`, không commit.
5. Lập lá số phải chạy được khi chưa bật database.
