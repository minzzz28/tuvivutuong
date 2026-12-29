// Hai lá số mẫu in trong "Tử vi tổng hợp" (Nguyễn Phát Lộc), chương 24. Sách không ghi ngày sinh;
// ngày giờ ở đây được suy ngược từ vị trí sao, rồi dùng để kiểm tra mọi sao còn lại.
import type { GioiTinh } from '../../src/modules/la-so/engine/an-sao.ts';
export interface MauTH { ten: string; canChi: string; am: [ngay: number, thang: number, nam: number]; gio: number; gioi: GioiTinh; cuc: number; napAm: string; than: string; o: Record<string, [ten: string, daiVan: number | null, sao: string]> }
export const TONG_HOP: MauTH[] = [
  { ten: 'tr.400, dương nam', canChi: 'Giáp Tý', am: [15, 11, 1924], gio: 0, gioi: 'nam', cuc: 2, napAm: 'Hải Trung Kim', than: 'Tý', o: {
    Tỵ: ['Nô Bộc', 52, 'Thái Dương M, Hóa Kỵ, Văn Tinh, Kiếp Sát, Thiên Trù, Phá Toái, Nguyệt Đức, Tử Phù, Địa Giải, Tiểu Hao, Tuyệt, Thiên Thương'],
    Ngọ: ['Thiên Di', 62, 'Phá Quân M, Hóa Quyền, Thiên Hư, Thai Phụ, Thiên Khốc, Thiên Giải, Tuế Phá, Tướng Quân, Thai'],
    Mùi: ['Tật Ách', 72, 'Thiên Cơ D, Đường Phù, Thiên Việt, Thiên Quan, Thiên Hình, Long Đức, Thiên Sứ, Tấu Thư, Dưỡng'],
    Thân: ['Tài Bạch', null, 'Tử Vi M, Thiên Phủ M, Phi Liêm, Bạch Hổ, Trường Sinh'],
    Dậu: ['Tử Tức', null, 'Thái Âm M, Thiên Phúc, Đào Hoa, Thiên Đức, Lưu Hà, Thiên Hỉ, Mộc Dục, Phúc Đức, Hỉ Thần'],
    Tuất: ['Phu Thê', null, 'Tham Lang V, Quả Tú, Quốc Ấn, Điếu Khách, Văn Xương, Bệnh Phù, Phượng Các, Quan Đới, Giải Thần, Linh Tinh, Bát Tọa, Địa Võng'],
    Thìn: ['Quan Lộc', 42, 'Vũ Khúc M, Hóa Khoa, Văn Khúc, Hoa Cái, Quan Phù, Long Trì, Thiên La, Thanh Long, Mộ, Tam Thai'],
    Mão: ['Điền Trạch', 32, 'Thiên Đồng D, Hồng Loan, Kình Dương, Lực Sĩ, Thiếu Âm, Thiên Quý, Tử'],
    Dần: ['Phúc Đức', 22, 'Thất Sát M, Lộc Tồn, Cô Thần, Phong Cáo, Tang Môn, Tả Phù, Bệnh, Thiên Mã, Hỏa Tinh, Bác Sĩ, Đẩu Quân'],
    Sửu: ['Phụ Mẫu', 12, 'Thiên Lương D, Đà La, Thiên Khôi, Suy, Thiếu Dương, Thiên Không, Quan Phủ'],
    Tý: ['Mệnh', 2, 'Liêm Trinh V, Thiên Tướng V, Hóa Lộc, Thái Tuế, Hữu Bật, Phục Binh, Đế Vượng, Thiên Tài, Thiên Thọ'],
    Hợi: ['Huynh Đệ', null, 'Cự Môn D, Địa Không, Thiên Y, Địa Kiếp, Lâm Quan, Thiên Riêu, Ân Quang, Trực Phù, Đại Hao'] } },
  { ten: 'tr.404, âm nam', canChi: 'Kỷ Tỵ', am: [25, 4, 1929], gio: 8, gioi: 'nam', cuc: 4, napAm: 'Đại Lâm Mộc', than: 'Sửu', o: {
    Tỵ: ['Tài Bạch', 44, 'Tử Vi, Thất Sát V, Phượng Các, Đà La, Giải Thần, Thái Tuế, Trường Sinh, Lực Sĩ'],
    Ngọ: ['Tử Tức', 34, 'Lộc Tồn, Lưu Hà, Đào Hoa, Thiên Không, Thiếu Dương, Bác Sĩ, Linh Tinh, Thiên Thọ, Dưỡng'],
    Mùi: ['Phu Thê', 24, 'Kình Dương, Địa Kiếp, Tả Phù, Hữu Bật, Tang Môn, Bát Tọa, Quan Phủ, Tam Thai, Thai, Hỏa Tinh'],
    Thân: ['Huynh Đệ', 14, 'Thiên Việt, Cô Thần, Thiên Trù, Phục Binh, Thiếu Âm, Tuyệt'],
    Dậu: ['Mệnh', 4, 'Phá Quân H, Liêm Trinh H, Mộ, Văn Tinh, Phá Toái, Thiên Quan, Đại Hao, Long Trì, Quan Phù'],
    Tuất: ['Phụ Mẫu', null, 'Phong Cáo, Tử Phù, Nguyệt Đức, Bệnh Phù, Hồng Loan, Đẩu Quân, Địa Giải, Địa Võng, Tử'],
    Thìn: ['Tật Ách', null, 'Thiên Cơ M, Thiên Lương M, Thiên Riêu, Hóa Khoa, Quả Tú, Thiên Y, Trực Phù, Thiên Hỉ, Mộc Dục, Thanh Long, Thiên Sứ, Thiên La'],
    Mão: ['Thiên Di', null, 'Thiên Tướng, Địa Không, Quan Đới, Tiểu Hao, Điếu Khách'],
    Dần: ['Nô Bộc', null, 'Cự Môn V, Thái Dương V, Quốc Ấn, Kiếp Sát, Thiên Phúc, Tướng Quân, Thai Phụ, Thiên Thương, Văn Xương, Lâm Quan, Thiên Tài, Phúc Đức, Thiên Đức'],
    Sửu: ['Quan Lộc', null, 'Tham Lang M, Vũ Khúc M, Hóa Lộc, Hóa Quyền, Hoa Cái, Thiên Khốc, Tấu Thư, Bạch Hổ, Đế Vượng, Ân Quang, Thiên Quý'],
    Tý: ['Điền Trạch', null, 'Thái Âm V, Thiên Đồng V, Thiên Khôi, Hóa Kỵ, Văn Khúc, Thiên Hình, Long Đức, Suy, Phi Liêm'],
    Hợi: ['Phúc Đức', null, 'Thiên Phủ, Đường Phù, Tuế Phá, Thiên Giải, Thiên Hư, Thiên Mã, Bệnh, Hỉ Thần'] } },
];
