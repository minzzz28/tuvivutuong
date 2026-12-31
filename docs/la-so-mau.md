# Bộ lá số mẫu

15 lá số dùng để đối chiếu với bộ tính. Mỗi lá ghi nguồn và vị trí sao đúng như nguồn in.

- Lá 1 tới 8 lấy từ sách. Lá 9 tới 15 lập trên tuvi.vn bằng ngày giờ sinh tự đặt, không phải của người thật.
- Bảng này chỉ ghi 14 sao chính. Các sao còn lại nằm trong tệp mẫu.
- Lá 1 tới 8 đã có bài kiểm tra tự động, chạy bằng `npm test`. Lá 9 tới 15 đã so 14 sao chính với bộ tính, khớp hết; bài kiểm tra tự động cho các lá này làm ở task "Tính lá số 12 cung".
- Tệp mẫu nằm ở `server/test/engine/`, riêng `mau-1911.ts` ở `server/test/api/`.

## Nguồn

| Số | Lá số | Nguồn | Tuổi | Ngày giờ sinh | Giới | Mệnh ở | Tệp |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Lưu Bang | Hi Di khảo luận, tr.370 | Giáp Ngọ | 13/11/1834 âm, giờ Ngọ | nam | Ngọ | `laso-mau.ts` |
| 2 | Hạng Võ | Hi Di khảo luận, tr.372 | Đinh Mão | 12/8/1807 âm, giờ Mão | nam | Ngọ | `laso-mau.ts` |
| 3 | Khổng Minh | Hi Di khảo luận, tr.374 | Tân Dậu | 10/4/1861 âm, giờ Tuất | nam | Mùi | `laso-mau.ts` |
| 4 | Hàn Tín | Hi Di khảo luận, tr.375 | Giáp Tuất | 5/11/1814 âm, giờ Ngọ | nam | Ngọ | `laso-mau.ts` |
| 5 | Người thành đạt | Hi Di khảo luận, tr.378 | Quý Mão | 20/5/1963 âm, giờ Dần | nữ | Thìn | `laso-mau.ts` |
| 6 | Người phá sản | Hi Di khảo luận, tr.381 | Mậu Tý | 4/1/1948 âm, giờ Tuất | nam | Thìn | `laso-mau.ts` |
| 7 | Lá mẫu tr.400 | Tử vi tổng hợp, tr.400 | Giáp Tý | 15/11/1924 âm, giờ Tý (suy ngược từ vị trí sao) | nam | Tý | `tonghop-mau.ts` |
| 8 | Lá mẫu tr.404 | Tử vi tổng hợp, tr.404 | Kỷ Tỵ | 25/4/1929 âm, giờ Thân (suy ngược từ vị trí sao) | nam | Dậu | `tonghop-mau.ts` |
| 9 | Ngày tự đặt 1 | [tuvi.vn](https://tuvi.vn/la-so-duong-nam-am-duong-nghich-ly-2-12-1910-ngo-13405) | Canh Tuất | 1/1/1911 dương, giờ Ngọ | nam | Mùi | `mau-1911.ts` |
| 10 | Ngày tự đặt 2 | [tuvi.vn](https://tuvi.vn/la-so-duong-nam-am-duong-nghich-ly-2-12-1910-dan-9299) | Canh Tuất | 1/1/1911 dương, giờ Dần | nam | Hợi | `mau-1911.ts` |
| 11 | Ngày tự đặt 3 | [tuvi.vn](https://tuvi.vn/la-so-duong-nam-am-duong-nghich-ly-17-8-1938-tuat-1053079) | Mậu Dần | 10/9/1938 dương, 19h30 (giờ Tuất) | nam | Hợi | `trang-mau.ts` |
| 12 | Ngày tự đặt 4 | [tuvi.vn](https://tuvi.vn/la-so-duong-nu-am-duong-thuan-ly-25-1-2000-dan-694941) | Canh Thìn | 29/2/2000 dương, 3h30 (giờ Dần) | nữ | Tý | `trang-mau.ts` |
| 13 | Ngày tự đặt 5 | [tuvi.vn](https://tuvi.vn/la-so-am-nu-am-duong-thuan-ly-10-11-1991-suu-373617) | Tân Mùi | 15/12/1991 dương, 1h30 (giờ Sửu) | nữ | Hợi | `trang-mau.ts` |
| 14 | Ngày tự đặt 6 | [tuvi.vn](https://tuvi.vn/la-so-duong-nam-am-duong-nghich-ly-21-10-2002-thin-519274) | Nhâm Ngọ | 25/11/2002 dương, 7h30 (giờ Thìn) | nam | Mùi | `trang-mau.ts` |
| 15 | Ngày tự đặt 7 | [tuvi.vn](https://tuvi.vn/la-so-am-nu-am-duong-thuan-ly-1-2-2023-ty-725302) | Quý Mão | 21/3/2023 dương, 23h30 (giờ Tý) | nữ | Mão | `trang-mau.ts` |

## Vị trí 14 sao chính

Mỗi ô là cung mà sao đứng.

| Sao | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tử Vi | Ngọ | Mùi | Ngọ | Dần | Tỵ | Sửu | Thân | Tỵ | Sửu | Hợi | Dậu | Sửu | Mùi | Hợi | Sửu |
| Thiên Cơ | Tỵ | Ngọ | Tỵ | Sửu | Thìn | Tý | Mùi | Thìn | Tý | Tuất | Thân | Tý | Ngọ | Tuất | Tý |
| Thái Dương | Mão | Thìn | Mão | Hợi | Dần | Tuất | Tỵ | Dần | Tuất | Thân | Ngọ | Tuất | Thìn | Thân | Tuất |
| Vũ Khúc | Dần | Mão | Dần | – | Sửu | Dậu | Thìn | Sửu | Dậu | Mùi | Tỵ | Dậu | Mão | Mùi | Dậu |
| Thiên Đồng | Sửu | Dần | Sửu | Dậu | Tý | Thân | Mão | Tý | Thân | Ngọ | Thìn | Thân | Dần | Ngọ | Thân |
| Liêm Trinh | Tuất | Hợi | Tuất | Ngọ | Dậu | Tỵ | Tý | Dậu | Tỵ | Mão | Sửu | Tỵ | Hợi | Mão | Tỵ |
| Thiên Phủ | Tuất | Dậu | Tuất | Dần | Hợi | Mão | Thân | Hợi | Mão | Tỵ | Mùi | Mão | Dậu | Tỵ | Mão |
| Thái Âm | Hợi | Tuất | Hợi | Mão | Tý | Thìn | Dậu | Tý | Thìn | Ngọ | Thân | Thìn | Tuất | Ngọ | Thìn |
| Tham Lang | Tý | Hợi | Tý | Thìn | Sửu | Tỵ | Tuất | Sửu | Tỵ | Mùi | Dậu | Tỵ | Hợi | Mùi | Tỵ |
| Cự Môn | Sửu | Tý | Sửu | Tỵ | Dần | Ngọ | Hợi | Dần | Ngọ | Thân | Tuất | Ngọ | Tý | Thân | Ngọ |
| Thiên Tướng | Dần | Sửu | Dần | Ngọ | Mão | Mùi | Tý | Mão | Mùi | Dậu | Hợi | Mùi | Sửu | Dậu | Mùi |
| Thiên Lương | Mão | Dần | Mão | Mùi | Thìn | Thân | Sửu | Thìn | Thân | Tuất | Tý | Thân | Dần | Tuất | Thân |
| Thất Sát | Thìn | Mão | Thìn | Thân | Tỵ | Dậu | Dần | Tỵ | Dậu | Hợi | Sửu | Dậu | Mão | Hợi | Dậu |
| Phá Quân | Thân | Mùi | Thân | Tý | Dậu | Sửu | Ngọ | Dậu | Sửu | Mão | Tỵ | Sửu | Mùi | Mão | Sửu |

## Ghi chú

- Hai cuốn sách và tuvi.vn an vài sao phụ khác nhau (ví dụ Kình Dương, Đà La của người âm nam). Lá 1 tới 6 được kiểm theo cách của chính cuốn sách đó. 14 sao chính không bị ảnh hưởng.
- Nhân vật cổ ở lá 1 tới 4: năm dương lịch chỉ để có đúng can chi mà sách ghi (ví dụ Giáp Ngọ), không phải năm sinh thật.
- Dấu – là sao sách không in trong lá đó, nên để trống, không tự điền.
- Lá Hạng Võ có hai chỗ sách in nhầm, ghi ở `LOI_IN` trong `laso-mau.ts`.
- Hai lá của "Tử vi tổng hợp" không in ngày sinh. Bài kiểm tra dò cả năm và chỉ có một ngày giờ khớp hết.
