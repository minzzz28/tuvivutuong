# TuviVuTuong

Web lập lá số tử vi 12 cung từ ngày giờ sinh. Về sau có luận giải, xem vận hạn, trò chuyện với AI và giúp người không nhớ giờ sinh tìm lại giờ.

**Hiện có:** trang chủ và trang lập lá số. Các phần khác làm dần theo [kiến trúc đã duyệt](docs/kien-truc.md).

## Cần cài trước

| Phần mềm | Phiên bản | Bắt buộc |
|---|---|---|
| [Node.js](https://nodejs.org) | 22.18 trở lên, nên dùng 24 | Có |
| [Git](https://git-scm.com) | Bản mới | Có |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Bản mới | Không, chỉ khi muốn bật database |

## Chạy dự án

```
npm install
npm run dev
```

Mở http://localhost:3000, bấm **Lập lá số**. Lệnh `npm run dev` bật cả client (cổng 3000) và server (cổng 4000). Bấm Ctrl+C để dừng.

Chưa cần database, cũng chưa cần tệp `.env`: lập lá số vẫn chạy.

Thử nhanh: dương lịch 12/5/2003, 6 giờ, nam. Kết quả là ngày âm 12/4/2003, tuổi Quý Mùi.

## Chạy bằng devcontainer (không bắt buộc)

Cách này có sẵn Node.js và database trong Docker, không cần cài Node.js hay tạo tệp `.env`.

1. Mở Docker Desktop. Trong VS Code, cài tiện ích **Dev Containers** của Microsoft.
2. Mở thư mục dự án, bấm F1, chọn **Dev Containers: Reopen in Container**. Lần đầu phải chờ tải và cài thư viện.
3. Mở Terminal trong VS Code, chạy:

```
npm run db:migrate
npm run dev
```

Mở http://localhost:3000. Lệnh `db:migrate` chỉ cần chạy lần đầu và khi cấu trúc bảng thay đổi. Trong container không dùng `db:up` và `db:down`, vì database đã tự bật.

Nếu đang chạy `npm run dev` bên ngoài thì tắt trước, để không tranh cổng 3000.

## Bật database khi không dùng devcontainer

Hiện chưa chức năng nào cần database.

1. Chép `.env.example` thành `.env` ở thư mục gốc, điền `POSTGRES_PASSWORD`.
2. Chép `server/.env.example` thành `server/.env`, điền `DATABASE_URL` khớp với bước 1.
3. Mở Docker Desktop rồi chạy:

```
npm run db:up
npm run db:migrate
```

4. Chạy `npm run dev`, mở http://localhost:4000/api/suc-khoe. Thấy `"database":"da_ket_noi"` là được.

Tắt database: `npm run db:down`. Dữ liệu vẫn còn.

## Các lệnh khác

| Lệnh | Việc |
|---|---|
| `npm test` | Kiểm tra bộ tính và API |
| `npm run typecheck` | Kiểm tra kiểu dữ liệu |
| `npm run lint` | Kiểm tra cách viết mã client |
| `npm run build` | Build cả server và client |

Mỗi lần đẩy mã lên GitHub, GitHub Actions tự chạy các lệnh trên.

## Sơ đồ thư mục

```
client/                 giao diện, Next.js
  src/app/              các trang
  src/features/         giao diện theo từng chức năng
  src/components/       thành phần dùng chung
  src/services/         nơi duy nhất gọi API
server/                 API và nghiệp vụ, NestJS
  src/modules/          mỗi chức năng một module
    la-so/engine/       bộ tính lá số
  src/common/           trả lỗi thống nhất
  src/config/           biến môi trường
  src/database/         kết nối Prisma
  prisma/               cấu trúc bảng
  test/                 bài kiểm tra
shared/                 kiểu dữ liệu dùng chung
docs/                   tài liệu
```

Chi tiết ở [docs/kien-truc.md](docs/kien-truc.md).

## API

`POST /api/la-so` nhận ngày giờ sinh, trả về lá số, không lưu gì:

```json
{ "lich": "duong", "ngay": 12, "thang": 5, "nam": 2003, "nhuan": false,
  "gio": 6, "phut": 0, "muiGio": 7, "gioiTinh": "nam" }
```

Lỗi luôn có dạng `{ "thongBao": "..." }`.

## Quy ước tính

- Giờ Tý là 23h tới 1h. Sinh từ 23h thì ngày âm tính theo ngày hôm sau.
- Tháng nhuận tính như tháng chính.

Nội dung chỉ mang tính tham khảo.
