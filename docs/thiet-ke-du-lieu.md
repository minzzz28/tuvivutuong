# Thiết kế cơ sở dữ liệu TuviVuTuong

Bản thiết kế ngày 29/12/2026, dùng PostgreSQL 17 và Prisma. Hiện database mới có hai bảng `cai_dat` và `doan_sach`, các bảng khác tạo dần theo từng đợt (mục 10).

## 1. Luồng của dự án và các bảng

Hai luồng tách riêng. Khách chưa đăng nhập vẫn lập được lá số, server tính xong không lưu gì.

**Luồng 1, người nhớ giờ sinh**

| Bước | Người dùng làm gì | Chức năng | Bảng |
|---|---|---|---|
| 1 | Nhập ngày giờ sinh, xem lá số 12 cung | A1, A2, A3, A7 | Không cần, bộ tính lo |
| 2 | Đăng nhập, đồng ý lưu dữ liệu, lưu hồ sơ | E4, E1, A5 | `nguoi_dung`, `dong_y`, `ho_so_la_so` |
| 3 | Xem luận giải và vận hạn | B2, B3, B5 | `bai_luan`, `cau_luan` |
| 4 | Khám hạn quá khứ | B8, B12 | `tra_loi_qua_khu` |
| 5 | Chat với AI về lá số đó | D1, D3, D4 | `cuoc_chat`, `tin_nhan`, `tin_nhan_luat` |
| 6 | Hết câu miễn phí thì mua lượt, mở mục trả phí | F2, F4, F7 | `giao_dich_luot`, `goi_luot`, `mo_khoa` |

**Luồng 2, người không nhớ giờ sinh**

| Bước | Người dùng làm gì | Chức năng | Bảng |
|---|---|---|---|
| 1 | Nhập ngày sinh, chọn khoảng sinh | C6 | `phien_tim_gio`, `ung_vien_gio` |
| 2 | Kể chuyện cũ, trả lời câu hỏi, đọc luận từng lá | C1, C7, C8 | `su_kien`, `ung_vien_gio` |
| 3 | Hệ thống chấm điểm, báo giờ khớp nhất | C2, C3 | `chi_tiet_diem` |
| 4 | Có giờ rồi thì tạo hồ sơ, chuyển sang luồng 1 | A5 | `ho_so_la_so` |

**Phía sau cả hai luồng** là bộ luật và phần quản trị (mục 7, 8).

```mermaid
classDiagram
    class nguoi_dung {
        +string id
        +string ma_nguoi_dung
        +string name
        +string email
        +boolean email_verified
        +string image?
        +string vai_tro
        +datetime khoa_luc?
        +string ly_do_khoa?
    }
    class phien_dang_nhap {
        +string id
        +string nguoi_dung_id
        +string token
        +datetime het_han_luc
        +string ip_address?
        +string user_agent?
    }
    class cach_dang_nhap {
        +string id
        +string nguoi_dung_id
        +string provider_id
        +string account_id
        +string password?
        +string access_token?
        +string refresh_token?
        +string id_token?
        +datetime access_token_expires_at?
        +datetime refresh_token_expires_at?
        +string scope?
    }
    class ma_xac_minh {
        +string id
        +string identifier
        +string value
        +datetime het_han_luc
    }
    class dong_y {
        +uuid id
        +string nguoi_dung_id
        +string loai
        +string phien_ban
        +datetime dong_y_luc
        +datetime rut_luc?
    }
    class ho_so_la_so {
        +uuid id
        +string nguoi_dung_id
        +string ten_goi
        +string gioi_tinh
        +string lich
        +int ngay
        +int thang
        +int nam
        +boolean nhuan
        +int gio
        +int phut
        +int mui_gio
        +string phien_ban_bo_tinh
    }
    class tai_lieu {
        +string ma
        +string ten
        +string tac_gia?
        +string ghi_chu?
    }
    class luat {
        +string ma
        +string loai
    }
    class phien_ban_luat {
        +uuid id
        +string luat_ma
        +int phien_ban
        +json dieu_kien
        +string dieu_kien_chua_doc_duoc?
        +string ngoai_le?
        +string chu_de
        +string chieu?
        +string noi_dung
        +string cau_hoi?
        +boolean tach_duoc_gio
        +string muc_hien
        +string phai?
        +string cach_cuc?
        +string trang_thai
        +string nguoi_sua_id?
        +string nguoi_duyet_id?
        +datetime duyet_luc?
    }
    class nguon_luat {
        +uuid phien_ban_luat_id
        +string tai_lieu_ma
        +string trang
    }
    class luat_trai_nhau {
        +string luat_ma_a
        +string luat_ma_b
        +string ghi_chu?
    }
    class doan_sach {
        +int id
        +string sach
        +int thu_tu
        +int trang_dau
        +int trang_cuoi
        +string muc
        +string cung?
        +string noi_dung
        +vector vector
    }
    class bai_luan {
        +uuid id
        +uuid ho_so_id
        +string loai
        +int nam?
        +int thang?
        +int ngay?
        +int cung?
        +string chu_de?
        +string muc_tot_xau?
    }
    class cau_luan {
        +uuid id
        +uuid bai_luan_id
        +int thu_tu
        +string noi_dung
        +json can_cu
        +uuid phien_ban_luat_id
    }
    class tra_loi_qua_khu {
        +uuid id
        +uuid ho_so_id
        +int nam
        +string cau_hoi
        +uuid phien_ban_luat_id
        +string tra_loi
        +datetime tra_loi_luc
    }
    class cuoc_chat {
        +uuid id
        +uuid ho_so_id
        +string tieu_de
    }
    class tin_nhan {
        +uuid id
        +uuid cuoc_chat_id
        +int thu_tu
        +string vai
        +string noi_dung
        +string trang_thai
        +string cach_tinh?
        +json can_cu?
        +string model?
        +int token_vao?
        +int token_ra?
    }
    class tin_nhan_luat {
        +uuid tin_nhan_id
        +uuid phien_ban_luat_id
    }
    class goi_luot {
        +uuid id
        +string ten
        +int gia
        +int so_luot
        +boolean dang_ban
    }
    class giao_dich_luot {
        +uuid id
        +string nguoi_dung_id?
        +string loai
        +int so_luot
        +string ma_tham_chieu
        +uuid goi_luot_id?
        +int so_tien?
        +string nguoi_thuc_hien_id?
        +string ly_do?
    }
    class muc_noi_dung {
        +string ma
        +string ten
        +boolean tra_phi
        +int so_luot_mo?
    }
    class mo_khoa {
        +uuid id
        +uuid ho_so_id
        +string muc_ma
        +int nam?
        +int thang?
        +int ngay?
        +uuid giao_dich_id
    }
    class cai_dat {
        +string khoa
        +json gia_tri
    }
    class nhat_ky_quan_tri {
        +uuid id
        +string nguoi_thuc_hien_id?
        +string hanh_dong
        +string doi_tuong
        +json truoc?
        +json sau?
        +string ly_do?
    }
    class phien_tim_gio {
        +uuid id
        +string nguoi_dung_id
        +string ten_goi
        +string gioi_tinh
        +string lich
        +int ngay
        +int thang
        +int nam
        +boolean nhuan
        +int mui_gio
        +string khoang_sinh
        +boolean co_the_sau_23h
        +string buoc
        +string trang_thai
        +uuid ho_so_id?
        +string phien_ban_bo_tinh
    }
    class ung_vien_gio {
        +uuid id
        +uuid phien_id
        +int gio_chi
        +boolean ngay_hom_sau
        +int thu_tu_hien
        +string muc_khop?
        +decimal diem?
    }
    class su_kien {
        +uuid id
        +uuid phien_id
        +string nguon
        +string chu_de
        +int nam
        +int thang?
        +int ngay?
        +boolean chac_chan
        +string loi_ke?
        +string tra_loi
        +datetime xac_nhan_luc?
    }
    class chi_tiet_diem {
        +uuid ung_vien_id
        +uuid su_kien_id
        +decimal diem
        +string ly_do
        +uuid phien_ban_luat_id?
    }
    class dot_do {
        +uuid id
        +string ten
        +string phien_ban_bo_tinh
        +json bao_cao?
    }
    class ca_do {
        +uuid id
        +uuid dot_do_id
        +uuid phien_id
        +int gio_that
        +datetime chot_luc?
        +datetime mo_luc?
        +int hang?
    }
    nguoi_dung "1" --> "0..*" phien_dang_nhap
    nguoi_dung "1" --> "0..*" cach_dang_nhap
    nguoi_dung "1" --> "0..*" dong_y
    nguoi_dung "1" --> "0..*" ho_so_la_so : lưu
    luat "1" --> "0..*" phien_ban_luat
    nguoi_dung "0..1" --> "0..*" phien_ban_luat : sửa
    nguoi_dung "0..1" --> "0..*" phien_ban_luat : duyệt
    phien_ban_luat "1" --> "0..*" nguon_luat
    tai_lieu "1" --> "0..*" nguon_luat
    luat "1" --> "0..*" luat_trai_nhau : luật A
    luat "1" --> "0..*" luat_trai_nhau : luật B
    ho_so_la_so "1" --> "0..*" bai_luan
    bai_luan "1" --> "0..*" cau_luan
    phien_ban_luat "1" --> "0..*" cau_luan : căn cứ
    ho_so_la_so "1" --> "0..*" tra_loi_qua_khu
    phien_ban_luat "1" --> "0..*" tra_loi_qua_khu : được hỏi
    ho_so_la_so "1" --> "0..*" cuoc_chat
    cuoc_chat "1" --> "0..*" tin_nhan
    tin_nhan "1" --> "0..*" tin_nhan_luat
    phien_ban_luat "1" --> "0..*" tin_nhan_luat : AI dùng
    nguoi_dung "0..1" --> "0..*" giao_dich_luot : cộng trừ lượt
    goi_luot "0..1" --> "0..*" giao_dich_luot
    nguoi_dung "0..1" --> "0..*" giao_dich_luot : quản trị cộng trừ
    ho_so_la_so "1" --> "0..*" mo_khoa
    muc_noi_dung "1" --> "0..*" mo_khoa
    giao_dich_luot "1" --> "0..1" mo_khoa : trả cho
    nguoi_dung "0..1" --> "0..*" nhat_ky_quan_tri : thực hiện
    nguoi_dung "1" --> "0..*" phien_tim_gio : tìm giờ
    ho_so_la_so "0..1" --> "0..1" phien_tim_gio : tìm ra
    phien_tim_gio "1" --> "0..*" ung_vien_gio
    phien_tim_gio "1" --> "0..*" su_kien
    ung_vien_gio "1" --> "0..*" chi_tiet_diem
    su_kien "1" --> "0..*" chi_tiet_diem
    phien_ban_luat "0..1" --> "0..*" chi_tiet_diem : để chấm
    dot_do "1" --> "0..*" ca_do
    phien_tim_gio "1" --> "0..1" ca_do
```

**Cách đọc các bảng bên dưới**

- Trong sơ đồ: `1` là đúng một, `0..1` là không hoặc một, `0..*` là không hoặc nhiều. Mũi tên đi từ bảng cha sang bảng con.
- Dấu `?` sau tên cột nghĩa là được để trống.
- `id` là khóa chính. Cột kết thúc bằng `_id` hoặc `_ma` trỏ sang bảng khác.
- Cột kết thúc bằng `_luc` là ngày giờ, có kèm múi giờ.
- Phần lớn bảng có `tao_luc`, bảng nào sửa được thì có thêm `cap_nhat_luc`. Không nhắc lại hai cột này.

## 2. Đăng ký, đăng nhập và đồng ý (E1, E4, E8, E9, F1)

Bốn bảng đầu theo cấu trúc bắt buộc của thư viện đăng nhập Better Auth, nên vài cột giữ tên tiếng Anh.

### Bảng 1. `nguoi_dung` – Tài khoản

Lưu tài khoản đăng nhập, quyền và trạng thái khóa.

`id`, `ma_nguoi_dung`, `name`, `email`, `email_verified`, `image?`, `vai_tro`, `khoa_luc?`, `ly_do_khoa?`

- `ma_nguoi_dung`: mã ngắn dễ đọc, dùng khi chuyển khoản và để quản trị tìm.
- `vai_tro`: người dùng hoặc quản trị.
- `khoa_luc`: có giá trị nghĩa là tài khoản đang bị khóa.

### Bảng 2. `phien_dang_nhap` – Phiên đăng nhập

Lưu mỗi thiết bị đang đăng nhập.

`id`, `nguoi_dung_id`, `token`, `het_han_luc`, `ip_address?`, `user_agent?`

### Bảng 3. `cach_dang_nhap` – Cách đăng nhập

Lưu cách vào tài khoản: bằng mật khẩu hoặc bằng Google.

`id`, `nguoi_dung_id`, `provider_id`, `account_id`, `password?`, `access_token?`, `refresh_token?`, `id_token?`, `access_token_expires_at?`, `refresh_token_expires_at?`, `scope?`

- `password`: đã băm, không ai đọc được mật khẩu gốc.
- Từ `access_token` trở đi chỉ dùng cho Google.

### Bảng 4. `ma_xac_minh` – Mã xác minh

Lưu liên kết đặt lại mật khẩu, dùng một lần và có hạn.

`id`, `identifier`, `value`, `het_han_luc`

### Bảng 5. `dong_y` – Đồng ý của người dùng

Lưu việc người dùng cho phép làm gì với dữ liệu của mình.

`id`, `nguoi_dung_id`, `loai`, `phien_ban`, `dong_y_luc`, `rut_luc?`

- `loai`: cho lưu dữ liệu, hoặc cho gửi AI. Hai việc hỏi riêng.
- `phien_ban`: bản nội dung mà người dùng đã đọc.

## 3. Luồng nhớ giờ sinh: lá số, luận giải, vận hạn, khám hạn

### Bảng 6. `ho_so_la_so` – Hồ sơ lá số (A5)

Lưu thông tin sinh của mình hoặc người thân, để lập lại lá số bất cứ lúc nào.

`id`, `nguoi_dung_id`, `ten_goi`, `gioi_tinh`, `lich`, `ngay`, `thang`, `nam`, `nhuan`, `gio`, `phut`, `mui_gio`, `phien_ban_bo_tinh`

- `lich`: người dùng nhập ngày dương hay ngày âm. `nhuan` chỉ dùng với tháng nhuận.
- `mui_gio`: múi giờ của đồng hồ lúc sinh, vì Việt Nam từng đổi giờ.
- Lưu rồi thì chỉ đổi được tên. Đổi giờ sinh là ra lá số khác nên phải tạo hồ sơ mới.

**Lá số 12 cung không có bảng riêng.** Server đọc hồ sơ này, đưa vào bộ tính và nhận về đủ 12 cung, cục, Mệnh, Thân, các sao và vận hạn. Lý do ở mục 9.

### Bảng 7. `bai_luan` – Bài luận (B2, B5, B6, B7, B9, B10, B11, B13)

Lưu mỗi bài luận của một hồ sơ: tổng quan, từng cung, từng chủ đề, từng năm, tháng hay đại vận.

`id`, `ho_so_id`, `loai`, `nam?`, `thang?`, `ngay?`, `cung?`, `chu_de?`, `muc_tot_xau?`

- `loai` cho biết là loại bài nào, các cột sau cho biết bài nói về năm nào, cung nào.
- Lưu lại để người đã trả phí xem lại vẫn thấy đúng bài cũ.

### Bảng 8. `cau_luan` – Câu luận (B3, B4)

Lưu từng câu trong bài, kèm căn cứ để trả lời "vì sao".

`id`, `bai_luan_id`, `thu_tu`, `noi_dung`, `can_cu`, `phien_ban_luat_id`

- `can_cu`: sao và cung, ví dụ cung Quan Lộc có Tử Vi.
- `phien_ban_luat_id`: luật sinh ra câu này. Luật bị tắt hoặc chuyển sang không hiện thì câu cũng ẩn.

### Bảng 9. `tra_loi_qua_khu` – Trả lời khám hạn quá khứ (B8, B12)

Lưu câu trả lời của người dùng về từng năm đã qua.

`id`, `ho_so_id`, `nam`, `cau_hoi`, `phien_ban_luat_id`, `tra_loi`, `tra_loi_luc`

- `tra_loi`: khớp, không khớp hoặc không nhớ.

## 4. Luồng không nhớ giờ sinh: tìm lại giờ (C1–C4, C6–C8, D2)

```mermaid
classDiagram
    class phien_tim_gio {
        +uuid id
        +string nguoi_dung_id
        +string ten_goi
        +string gioi_tinh
        +string lich
        +int ngay
        +int thang
        +int nam
        +boolean nhuan
        +int mui_gio
        +string khoang_sinh
        +boolean co_the_sau_23h
        +string buoc
        +string trang_thai
        +uuid ho_so_id?
        +string phien_ban_bo_tinh
    }
    class ung_vien_gio {
        +uuid id
        +uuid phien_id
        +int gio_chi
        +boolean ngay_hom_sau
        +int thu_tu_hien
        +string muc_khop?
        +decimal diem?
    }
    class su_kien {
        +uuid id
        +uuid phien_id
        +string nguon
        +string chu_de
        +int nam
        +int thang?
        +int ngay?
        +boolean chac_chan
        +string loi_ke?
        +string tra_loi
        +datetime xac_nhan_luc?
    }
    class chi_tiet_diem {
        +uuid ung_vien_id
        +uuid su_kien_id
        +decimal diem
        +string ly_do
        +uuid phien_ban_luat_id?
    }
    class nguoi_dung
    class ho_so_la_so
    nguoi_dung "1" --> "0..*" phien_tim_gio : tìm giờ
    ho_so_la_so "0..1" --> "0..1" phien_tim_gio : tìm ra
    phien_tim_gio "1" --> "0..*" ung_vien_gio
    phien_tim_gio "1" --> "0..*" su_kien
    ung_vien_gio "1" --> "0..*" chi_tiet_diem
    su_kien "1" --> "0..*" chi_tiet_diem
```

### Bảng 10. `phien_tim_gio` – Phiên tìm giờ sinh

Lưu một lần tìm giờ. Thoát ra vào lại vẫn làm tiếp được.

`id`, `nguoi_dung_id`, `ten_goi`, `gioi_tinh`, `lich`, `ngay`, `thang`, `nam`, `nhuan`, `mui_gio`, `khoang_sinh`, `co_the_sau_23h`, `buoc`, `trang_thai`, `ho_so_id?`, `phien_ban_bo_tinh`

- `khoang_sinh`: sáng, trưa, chiều, tối, đêm hoặc không nhớ.
- `co_the_sau_23h`: nếu có thì xét thêm giờ Tý của ngày hôm sau.
- `trang_thai`: đang làm, có kết quả, hoặc chưa đủ dữ kiện.
- `ho_so_id`: hồ sơ được tạo khi đã tìm ra giờ.

### Bảng 11. `ung_vien_gio` – Các giờ đang so

Lưu mỗi giờ đang xét, một giờ là một lá số. Một ngày có 12 lá.

`id`, `phien_id`, `gio_chi`, `ngay_hom_sau`, `thu_tu_hien`, `muc_khop?`, `diem?`

- `gio_chi`: từ 0 là Tý tới 11 là Hợi.
- `thu_tu_hien`: thứ tự xáo trộn khi cho đọc bài luận, để người dùng không đoán được giờ.
- `muc_khop`: người dùng chấm lá này khớp, khớp một phần hay không khớp.

### Bảng 12. `su_kien` – Chuyện đã xảy ra

Lưu chuyện người dùng kể hoặc trả lời khi hệ thống hỏi.

`id`, `phien_id`, `nguon`, `chu_de`, `nam`, `thang?`, `ngay?`, `chac_chan`, `loi_ke?`, `tra_loi`, `xac_nhan_luc?`

- `nguon`: tự kể hoặc hệ thống hỏi.
- `tra_loi`: đúng, không hoặc không nhớ.
- `xac_nhan_luc`: sự kiện do AI đọc từ lời kể phải được người dùng xác nhận mới đem chấm.

### Bảng 13. `chi_tiet_diem` – Chi tiết điểm

Lưu lý do mỗi giờ được cộng hay trừ điểm.

`ung_vien_id`, `su_kien_id`, `diem`, `ly_do`, `phien_ban_luat_id?`

- Sửa câu trả lời thì tính lại toàn bộ.

## 5. Chat với AI (D1, D3, D4)

### Bảng 14. `cuoc_chat` – Cuộc trò chuyện

Lưu một cuộc trò chuyện, gắn với đúng một hồ sơ lá số.

`id`, `ho_so_id`, `tieu_de`

- Không cần lưu người dùng, vì hồ sơ đã cho biết là của ai.

### Bảng 15. `tin_nhan` – Tin nhắn

Lưu từng tin của người dùng và của AI.

`id`, `cuoc_chat_id`, `thu_tu`, `vai`, `noi_dung`, `trang_thai`, `cach_tinh?`, `can_cu?`, `model?`, `token_vao?`, `token_ra?`

- `vai`: người dùng hoặc AI.
- `trang_thai`: đang trả lời, xong hoặc lỗi.
- `cach_tinh`: câu miễn phí hay câu trừ lượt.
- `model`, `token_vao`, `token_ra`: để theo dõi chi phí AI.

### Bảng 16. `tin_nhan_luat` – Luật AI đã dùng

Lưu câu trả lời của AI dựa trên những luật nào.

`tin_nhan_id`, `phien_ban_luat_id`

## 6. Lượt dùng và mục trả phí (F2, F3, F4, F7, F8)

```mermaid
classDiagram
    class cuoc_chat {
        +uuid id
        +uuid ho_so_id
        +string tieu_de
    }
    class tin_nhan {
        +uuid id
        +uuid cuoc_chat_id
        +int thu_tu
        +string vai
        +string noi_dung
        +string trang_thai
        +string cach_tinh?
        +json can_cu?
        +string model?
        +int token_vao?
        +int token_ra?
    }
    class goi_luot {
        +uuid id
        +string ten
        +int gia
        +int so_luot
        +boolean dang_ban
    }
    class giao_dich_luot {
        +uuid id
        +string nguoi_dung_id?
        +string loai
        +int so_luot
        +string ma_tham_chieu
        +uuid goi_luot_id?
        +int so_tien?
        +string nguoi_thuc_hien_id?
        +string ly_do?
    }
    class muc_noi_dung {
        +string ma
        +string ten
        +boolean tra_phi
        +int so_luot_mo?
    }
    class mo_khoa {
        +uuid id
        +uuid ho_so_id
        +string muc_ma
        +int nam?
        +int thang?
        +int ngay?
        +uuid giao_dich_id
    }
    class nguoi_dung
    class ho_so_la_so
    ho_so_la_so "1" --> "0..*" cuoc_chat
    cuoc_chat "1" --> "0..*" tin_nhan
    nguoi_dung "0..1" --> "0..*" giao_dich_luot : cộng trừ lượt
    goi_luot "0..1" --> "0..*" giao_dich_luot
    nguoi_dung "0..1" --> "0..*" giao_dich_luot : quản trị cộng trừ
    ho_so_la_so "1" --> "0..*" mo_khoa
    muc_noi_dung "1" --> "0..*" mo_khoa
    giao_dich_luot "1" --> "0..1" mo_khoa : trả cho
```

### Bảng 17. `goi_luot` – Gói lượt

Lưu các gói đang bán, quản trị đổi giá được.

`id`, `ten`, `gia`, `so_luot`, `dang_ban`

### Bảng 18. `giao_dich_luot` – Sổ cộng trừ lượt

Lưu mọi lần cộng, trừ lượt. Chỉ ghi thêm, không sửa, không xóa.

`id`, `nguoi_dung_id?`, `loai`, `so_luot`, `ma_tham_chieu`, `goi_luot_id?`, `so_tien?`, `nguoi_thuc_hien_id?`, `ly_do?`

- `loai`: mua gói, quản trị cộng, quản trị trừ, hỏi AI, hỏi miễn phí, mở khóa.
- `so_luot`: cộng thì dương, trừ thì âm, câu miễn phí là 0. **Số lượt còn lại là tổng cột này.**
- `ma_tham_chieu`: mã chuyển khoản hoặc mã tin nhắn, không được trùng nên không cộng trừ hai lần.
- `nguoi_dung_id`: để trống khi tài khoản đã xóa.

### Bảng 19. `muc_noi_dung` – Mục miễn phí, trả phí

Lưu từng mục là miễn phí hay trả phí, quản trị bật tắt được.

`ma`, `ten`, `tra_phi`, `so_luot_mo?`

- `so_luot_mo`: tốn mấy lượt để mở mục này.

### Bảng 20. `mo_khoa` – Mục đã mở

Lưu mục người dùng đã trả phí, để xem lại không mất thêm.

`id`, `ho_so_id`, `muc_ma`, `nam?`, `thang?`, `ngay?`, `giao_dich_id`

### Một câu hỏi AI được tính lượt như thế nào

1. Server khóa dòng của người dùng, để hai câu gửi cùng lúc phải xếp hàng.
2. Còn câu miễn phí thì dùng câu miễn phí. Hết thì lấy tổng sổ giao dịch trừ số câu AI đang trả lời dở. Không còn lượt thì báo cần mua gói.
3. Tạo tin nhắn AI ở trạng thái đang trả lời, mở khóa, rồi mới gọi AI.
4. AI trả lời xong thì ghi một dòng vào sổ, mã tham chiếu là mã tin nhắn.
5. AI lỗi thì không ghi gì vào sổ, nên không mất lượt. Tin nào đang trả lời quá lâu cũng coi là lỗi.

## 7. Bộ luật (B1, C4, D5, E3, E6, E7)

Luận giải, khám hạn, tìm giờ và AI đều lấy luật từ đây.

```mermaid
classDiagram
    class luat {
        +string ma
        +string loai
    }
    class phien_ban_luat {
        +uuid id
        +string luat_ma
        +int phien_ban
        +json dieu_kien
        +string dieu_kien_chua_doc_duoc?
        +string ngoai_le?
        +string chu_de
        +string chieu?
        +string noi_dung
        +string cau_hoi?
        +boolean tach_duoc_gio
        +string muc_hien
        +string phai?
        +string cach_cuc?
        +string trang_thai
        +string nguoi_sua_id?
        +string nguoi_duyet_id?
        +datetime duyet_luc?
    }
    class tai_lieu {
        +string ma
        +string ten
        +string tac_gia?
        +string ghi_chu?
    }
    class nguon_luat {
        +uuid phien_ban_luat_id
        +string tai_lieu_ma
        +string trang
    }
    class luat_trai_nhau {
        +string luat_ma_a
        +string luat_ma_b
        +string ghi_chu?
    }
    class cau_luan
    class tra_loi_qua_khu
    class tin_nhan_luat
    luat "1" --> "0..*" phien_ban_luat
    phien_ban_luat "1" --> "0..*" nguon_luat
    tai_lieu "1" --> "0..*" nguon_luat
    luat "1" --> "0..*" luat_trai_nhau : luật A
    luat "1" --> "0..*" luat_trai_nhau : luật B
    phien_ban_luat "1" --> "0..*" cau_luan : căn cứ
    phien_ban_luat "1" --> "0..*" tra_loi_qua_khu : được hỏi
    phien_ban_luat "1" --> "0..*" tin_nhan_luat : AI dùng
```

### Bảng 21. `luat` – Luật

Lưu mã cố định của mỗi luật.

`ma`, `loai`

- `loai`: luật xem hạn hoặc luật nền của lá số gốc.

### Bảng 22. `phien_ban_luat` – Phiên bản luật

Lưu nội dung luật. Mỗi lần sửa là một dòng mới, bản cũ vẫn còn.

`id`, `luat_ma`, `phien_ban`, `dieu_kien`, `dieu_kien_chua_doc_duoc?`, `ngoai_le?`, `chu_de`, `chieu?`, `noi_dung`, `cau_hoi?`, `tach_duoc_gio`, `muc_hien`, `phai?`, `cach_cuc?`, `trang_thai`, `nguoi_sua_id?`, `nguoi_duyet_id?`, `duyet_luc?`

- `dieu_kien`: sao, thế đứng, sao đi kèm, cung. Máy đọc phần này để chọn luật hợp với lá số.
- `dieu_kien_chua_doc_duoc`: phần máy chưa hiểu. Còn chữ ở đây thì database không cho duyệt.
- `cau_hoi`: câu dùng để hỏi khi khám hạn quá khứ hoặc tìm giờ. `tach_duoc_gio`: luật có giúp phân biệt các giờ sinh không.
- `muc_hien`: hiện, nói nhẹ hoặc không hiện. Luật không hiện thì không bao giờ trả ra cho người dùng.
- `trang_thai`: chưa duyệt, đã duyệt hoặc đã tắt. Chỉ luật đã duyệt mới được dùng, mỗi luật chỉ có một bản đang dùng.

### Bảng 23. `tai_lieu` – Tài liệu nguồn

Lưu tên tài liệu mà luật được trích ra. Chỉ quản trị thấy.

`ma`, `ten`, `tac_gia?`, `ghi_chu?`

### Bảng 24. `nguon_luat` – Nguồn của luật

Lưu luật nào lấy từ tài liệu nào, trang nào.

`phien_ban_luat_id`, `tai_lieu_ma`, `trang`

### Bảng 25. `luat_trai_nhau` – Luật nói ngược nhau

Lưu hai luật trái ý nhau. Giữ cả hai, không tự gộp.

`luat_ma_a`, `luat_ma_b`, `ghi_chu?`

### Bảng 26. `doan_sach` – Đoạn tài liệu (đã có)

Lưu các đoạn tài liệu để người soạn luật tra cứu. Không trả ra cho người dùng.

`id`, `sach`, `thu_tu`, `trang_dau`, `trang_cuoi`, `muc`, `cung?`, `noi_dung`, `vector`

## 8. Quản trị và đo độ đúng (E2, F8, F9)

### Bảng 27. `cai_dat` – Cài đặt (đã có)

Lưu các con số quản trị đổi được mà không sửa mã, ví dụ số câu miễn phí.

`khoa`, `gia_tri`

### Bảng 28. `nhat_ky_quan_tri` – Nhật ký quản trị

Lưu quản trị nào đã đổi gì, lúc nào.

`id`, `nguoi_thuc_hien_id?`, `hanh_dong`, `doi_tuong`, `truoc?`, `sau?`, `ly_do?`

### Bảng 29. `dot_do` – Đợt đo độ đúng

Lưu một đợt thử với những người biết chắc giờ sinh, để đo hệ thống tìm đúng bao nhiêu.

`id`, `ten`, `phien_ban_bo_tinh`, `bao_cao?`

### Bảng 30. `ca_do` – Người trong đợt đo

Lưu giờ sinh thật của từng người, tách khỏi phần chấm điểm.

`id`, `dot_do_id`, `phien_id`, `gio_that`, `chot_luc?`, `mo_luc?`, `hang?`

- Hệ thống chốt kết quả rồi mới được mở giờ thật, database chặn nếu mở sớm.
- `hang`: giờ thật đứng thứ mấy trong kết quả hệ thống đưa ra.

## 9. Vì sao thiết kế như vậy

| Quyết định | Vì sao |
|---|---|
| **Không lưu lá số đã tính**, chỉ lưu ngày giờ sinh và phiên bản bộ tính | Cùng đầu vào thì bộ tính luôn ra cùng lá số. Lưu cả lá số là lưu hai nơi, dễ lệch nhau khi sửa bộ tính. Tính lại rất nhanh |
| **Không cho sửa ngày giờ sinh của hồ sơ đã lưu**, chỉ đổi tên hoặc xóa | Một cuộc chat gắn với một lá số gốc. Đổi giờ sinh là ra lá số khác, nên phải tạo hồ sơ mới |
| **Sửa luật thì tạo phiên bản mới**, không ghi đè | Câu luận cũ vẫn biết mình dựa trên bản nào, và quay lại bản cũ được |
| **Mỗi câu luận gắn với một phiên bản luật** và ghi sao, cung làm căn cứ | Người dùng hỏi "vì sao" thì trả lời được. Không có luật thì không có câu luận |
| **Số lượt còn lại là tổng của sổ giao dịch**, không lưu thành một con số riêng | Sổ chỉ ghi thêm nên luôn dò lại được vì sao còn từng đó lượt |
| **Giá, số lượt, số câu miễn phí, mục trả phí đều nằm trong bảng** | Quản trị đổi được ngay, không phải sửa mã |
| **Tách phiên tìm giờ khỏi hồ sơ** | Người nhớ giờ và người không nhớ giờ đi hai luồng khác nhau. Tìm ra giờ rồi mới tạo hồ sơ |
| **Đặt ràng buộc ngay trong database** ở những chỗ quan trọng | Mã có lỗi thì database vẫn chặn, ví dụ cộng lượt hai lần hay duyệt luật chưa đọc được |

## 10. Tạo bảng theo từng đợt

| Đợt | Bảng thêm mới |
|---|---|
| Đã có | `cai_dat`, `doan_sach` |
| 2. Luận hạn | `luat`, `phien_ban_luat`, `tai_lieu`, `nguon_luat`, `luat_trai_nhau` |
| 3. Tài khoản | `nguoi_dung`, `phien_dang_nhap`, `cach_dang_nhap`, `ma_xac_minh`, `dong_y`, `ho_so_la_so`; thêm cột người sửa, người duyệt vào `phien_ban_luat` |
| 4. Luận giải, khám hạn | `bai_luan`, `cau_luan`, `tra_loi_qua_khu` |
| 5. Tìm giờ sinh | `phien_tim_gio`, `ung_vien_gio`, `su_kien`, `chi_tiet_diem` |
| 6. Đo độ đúng | `dot_do`, `ca_do` |
| 7. AI | `cuoc_chat`, `tin_nhan`, `tin_nhan_luat`, `giao_dich_luot`, `goi_luot` |
| 8. Quản trị | `muc_noi_dung`, `mo_khoa`, `nhat_ky_quan_tri` |

## 11. Quyền riêng tư và xóa dữ liệu

- Chưa có `dong_y` loại `luu_du_lieu` thì không lưu hồ sơ. Chưa có loại `gui_cho_ai` thì không mở được chat. Khách vẫn lập được lá số, server tính xong không lưu lại gì.
- **Xóa hồ sơ:** xóa luôn bài luận, câu trả lời, cuộc chat và mục đã mở của hồ sơ đó.
- **Xóa tài khoản:** xóa hẳn mọi hồ sơ, cuộc chat và phiên tìm giờ. Sổ giao dịch giữ lại số liệu nhưng bỏ người dùng, nên không biết là của ai.
- Quản trị xem được tài khoản và số lượt, không xem được mật khẩu.
- Nhật ký quản trị không ghi ngày sinh hay nội dung chat.

## 12. Đối chiếu với 50 chức năng

| Chức năng | Bảng dùng |
|---|---|
| A1, A2, A3, A4, A7 | Không cần database, bộ tính lo |
| A5 | `ho_so_la_so` |
| A6 | Chưa thiết kế, quyết khi làm tới đợt 9 |
| B1, E3, E7 | `luat`, `phien_ban_luat`, `luat_trai_nhau` |
| B2, B5, B6, B7, B9, B10, B11, B13 | `bai_luan`, `cau_luan` |
| B3 | `cau_luan.can_cu` |
| B4 | `phien_ban_luat.muc_hien` |
| B8, B12 | `tra_loi_qua_khu`, `phien_ban_luat` |
| C1, C7, D2 | `su_kien` |
| C2, C3 | `ung_vien_gio`, `chi_tiet_diem` |
| C4 | `phien_ban_luat.tach_duoc_gio`, `su_kien` |
| C6, C8 | `phien_tim_gio`, `ung_vien_gio` |
| D1, D3, D4 | `cuoc_chat`, `tin_nhan`, `tin_nhan_luat` |
| D5 | `phien_ban_luat.phai` |
| E1 | `dong_y` |
| E2 | `dot_do`, `ca_do` |
| E4, E8, E9 | `nguoi_dung`, `phien_dang_nhap`, `cach_dang_nhap`, `ma_xac_minh` |
| E5 | Không cần database |
| E6 | `tai_lieu`, `nguon_luat` |
| F1, F9 | `nguoi_dung.vai_tro`, `nguoi_dung.khoa_luc`, `nhat_ky_quan_tri` |
| F2, F4 | `giao_dich_luot`, `cai_dat` |
| F3 | `goi_luot`, `cai_dat` |
| F5 | `giao_dich_luot.ma_tham_chieu`, thiết kế thêm khi được phép thu phí |
| F6 | `muc_noi_dung`, thiết kế thêm khi được phép thu phí |
| F7, F8 | `muc_noi_dung`, `mo_khoa` |

## 13. Đã kiểm chứng

Đã dựng đủ 30 bảng trên một database tạm rồi thử:

| Thử | Kết quả |
|---|---|
| Một luật có hai phiên bản cùng được duyệt | Bị chặn |
| Duyệt luật còn điều kiện máy chưa đọc được | Bị chặn |
| Cộng lượt hai lần với cùng mã tham chiếu | Bị chặn |
| Sửa hoặc xóa giao dịch cũ | Bị chặn |
| Trừ lượt nhưng ghi số dương | Bị chặn |
| Lưu hai bài luận giống nhau cho cùng một năm | Bị chặn |
| Còn 1 lượt, gửi hai câu cùng lúc | Chỉ một câu được nhận |
| AI trả lời lỗi | Số lượt còn nguyên |
| Mở giờ sinh thật khi hệ thống chưa chốt kết quả đo | Bị chặn |
| Xóa tài khoản | Hồ sơ và chat mất hẳn, sổ giao dịch còn nhưng không gắn với ai |

## 14. Chưa chốt

| Câu hỏi | Thiết kế đang để thế nào |
|---|---|
| Mở mục trả phí bằng lượt hay mua gói riêng? | Bằng lượt, qua cột `so_luot_mo`. Đổi sang gói riêng thì phải thêm bảng |
| 2 câu miễn phí tính cho cả tài khoản hay mỗi ngày? | Cách nào cũng được, vì mỗi câu miễn phí là một dòng có ngày giờ trong sổ |
| Bộ tính đổi phiên bản thì hồ sơ cũ xử lý ra sao? | Đề xuất: tính lại bằng bản mới và báo cho người dùng |
